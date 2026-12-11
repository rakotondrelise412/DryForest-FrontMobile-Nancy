import { API_BASE_URL } from '../config/api';
import { LoginRequest, LoginResponse } from '../types/dto/auth.dto';
import { UserService } from './users.service';
import { Person, Role, Users } from '../types/entities/user.entity';
import { UserRepository } from '../db/repositories/user.repository';
import { generateSalt, hashPassword, verifyPassword } from '../utils/hash';
import { PersonService } from './person.service';
import { RoleService } from './role.service';
import { Site } from '../types/entities/site.entity';
import { SiteService } from './site.service';
import { ConfigService } from './config.service';
import { Config } from '../types/dto/config.dto';

class AuthService {
    private baseURL = `${API_BASE_URL}`;

    validateAccess(data: LoginResponse, config: Config): boolean {
        const role = data.role.toLowerCase();
        const domain = config.domain;
        
        if (role ===  'admin') return true;

        if (domain === 'reforestation' && role === 'pépiniériste') {
            return false;
        }
        else if (domain === 'nursery') {
            if (role === 'patrouilleur' || role === 'reboiseur') return false;

            if (Number(config.id_site) !== Number(data.id_site)) return false;
        }

        return true;
    }

    async loginOnline(credentials: LoginRequest): Promise<LoginResponse> {
        console.log('🔐 Connexion à:', `${this.baseURL}/auth/mobilelogin`);
        
        const config = await ConfigService.getStoredConfig();

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000);

        try {
            const response = await fetch(`${this.baseURL}/auth/mobilelogin`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify(credentials),
                signal: controller.signal
            });
        
            // Gestion fine des codes HTTP
            if (!response.ok) {
                const errorText = await response.text();
                console.error(`❌ HTTP ${response.status}:`, errorText);

                // Messages utilisateur selon le code
                if (response.status === 401) {
                    throw new Error('Identifiant ou mot de passe incorrect');
                } else if (response.status === 403) {
                    throw new Error('Ce compte n\'est pas autorisé sur l\'application mobile');
                } else if (response.status === 404) {
                    throw new Error('Service de connexion indisponible');
                } else if (response.status >= 500) {
                    throw new Error('Serveur temporairement indisponible. Réessayez dans quelques secondes.');
                } else {
                    throw new Error(`Erreur de connexion (${response.status})`);
                }
            }

            const data = await response.json() as LoginResponse;
            
            if (!data.token || !data.id_user || !data.expires_at || !data.id_person) {
                console.error('Réponse serveur incomplète:', data);
                throw new Error('Réponse du serveur incomplète. Contactez l\'administrateur.');
            }

            if (config) {
                const valid = this.validateAccess(data, config);
                if (!valid) {
                    const domain = config.domain === 'nursery' ? 'pépinière' : 'reforestation';
                    throw new Error(`Cet appareil est configuré pour la ${domain}. Accès refusé pour votre profil.`);
                }
            }

            console.log('✅ Connexion réussie pour:', data.username);
            return data;
            
        } catch (error: any) {
            // Gestion spécifique des erreurs réseau
            if (error.name === 'AbortError') {
                throw new Error('Connexion trop lente. Vérifiez votre réseau ou réessayez.');
            }
            
            if (error.message?.includes('Network request failed') || error.message?.includes('fetch')) {
                throw new Error('Impossible de joindre le serveur. Vérifiez votre connexion WiFi/4G.');
            }
            
            // Propager les erreurs métier déjà formatées
            throw error;
            
        } finally {
            clearTimeout(timeoutId);
        }
    }

    async saveUsersFromServer(data: LoginResponse, password: string): Promise<Users> {
        const salt = generateSalt();
        const password_hash = await hashPassword(password, salt);

        const role: Role = {
            id_role: data.id_role,
            name: data.role
        };
        await RoleService.addRole(role);

        if (data.id_site && data.site) {
            const site: Site = {
                id_site: data.id_site,
                name: data.site
            };
            await SiteService.addSite(site);
        }

        const person: Person = {
            id_person: data.id_person,
            last_name: data.last_name,
            first_name: data.first_name,
            id_role: data.id_role,
            id_site: data.id_site
        };
        await PersonService.save(person);

        const users: Users = {
            id_user: data.id_user,
            username: data.username,
            password_hash,
            salt,
            token: data.token,
            expires_at: data.expires_at,
            id_person: data.id_person,
            is_logged_in: 1
        };

        const usersCreate = await UserRepository.createOrUpdateUsers(users);

        if(usersCreate) {
            const usersData = await UserRepository.getById(usersCreate.id_user);
            console.log('📱 SQLite contient:', usersData?.username, usersData?.person?.first_name);
        }
        console.log('💾 Utilisateur sauvegardé localement:', users.username);
        
        return users;
    }

    async loginOffline(credentials: LoginRequest): Promise<Users> {
        // 1. Chercher l'utilisateur
        const user = await UserRepository.getByUsername(credentials.username);
        
        if (!user) {
            throw new Error("Utilisateur non trouvé localement. Connectez-vous une fois en ligne.");
        }

        // 2. Vérifier session non expirée
        const now = new Date();
        const expiry = new Date(user.expires_at);
        
        if (now > expiry) {
            throw new Error('Session expirée. Connexion internet requise pour rafraîchir.');
        }

        // 3. Vérifier mot de passe
        const isValid = await verifyPassword(credentials.password, user.salt, user.password_hash);
        
        if (!isValid) {
            throw new Error("Mot de passe incorrect");
        }
        
        // 4. Marquer comme connecté
        await UserRepository.changeStatus(user.id_user, true);
        
        // 🆕 Recharger l'user mis à jour pour retourner l'état frais
        const updatedUser = await UserRepository.getById(user.id_user);
        if (!updatedUser) throw new Error("Erreur récupération utilisateur");
        
        return updatedUser;
    }

    async logoutOnline(token: string): Promise<void> {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s

            const response = await fetch(`${API_BASE_URL}/auth/logout`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
                signal: controller.signal // 🆕 Utilise controller, pas AbortSignal.timeout
            });

            clearTimeout(timeoutId); // 🆕 Nettoyer le timeout

            if (!response.ok) {
                console.warn('Déconnexion serveur échouée:', response.status);
            }
        } catch (error) {
            console.warn('Impossible de contacter le serveur pour déconnexion:', error);
        }
    }

    async logoutOffline(id_user: number): Promise<void> {
        await UserService.changeStatus(id_user, false);
        console.log('🚪 Déconnexion locale - is_logged_in mis à 0 pour user:', id_user);
    }

    async getToken(): Promise<string | null> {
    const user = await UserRepository.getLoggedUser();
    return user?.token || null;
    }

    async getCurrentUser(): Promise<Users | null> {
    return await UserRepository.getLoggedUser();
    }

}

export default new AuthService();
