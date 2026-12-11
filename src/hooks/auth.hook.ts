import { useCallback, useState } from 'react';
import { Alert } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import AuthService from '@/src/services/auth.service';
import { Users } from '../types/entities/user.entity';
import { UserService } from '../services/users.service';
import { LoginRequest, LoginResponse } from '../types/dto/auth.dto';
import { router } from 'expo-router';

export const useAuth = () => {
  const [user, setUser] = useState<LoginResponse | Users | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(true);

  const [credentials, setCredentials] = useState<LoginRequest>({username: '', password: ''});

  const [isInitializing, setIsInitializing] = useState(true);

  
  const checkConnection = useCallback(async (): Promise<boolean> => {
    try {
      const state = await NetInfo.fetch();
      const online = Boolean(state.isConnected && state.isInternetReachable);
      setIsOnline(online); 
      return online;
    } catch (error) {
      console.error('Erreur vérification connexion:', error);
      setIsOnline(false);
      return false;
    }
  }, []);

  const login = useCallback(async (): Promise<boolean> => {
    try {
      console.log('🚀 Début login - credentials:', credentials);
      setLoading(true);
      setError(null);

      if (!credentials.username.trim() || !credentials.password.trim()) {
        setError("Veuillez entrer vos identifiants!");
        return false;
      }

      const online = await checkConnection();
      console.log('📡 Statut connexion:', online);

      if (online) {
          try {
              console.log('🌐 Mode ONLINE - Connexion au serveur...');
              const response = await AuthService.loginOnline(credentials);

              await AuthService.saveUsersFromServer(response, credentials.password);
              console.log('💾 Utilisateur sauvegardé localement pour mode hors ligne');
              
              setUser(response);
              console.log('✅ Connexion EN LIGNE réussie!');
              return true;
        } catch (error) {
          // Vérification de type avant d'accéder à .message
          if (error instanceof Error && 
              (error.message.includes('serveur') || error.message.includes('Connexion'))) {
              console.log('⚠️ Échec online, tentative offline si données locales existent...');
          }
          throw error; 
      }
      } else {
        // Mode HORS LIGNE
        try {
          const localUser = await AuthService.loginOffline(credentials);
          setUser(localUser);
          console.log('✅ Connexion HORS LIGNE réussie!');
          return true;
        } catch (error) {
          throw new Error(error instanceof Error ? error.message : 'Utilisateur non trouvé localement. Connectez-vous d\'abord en ligne une fois.');
        }
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur';
      setError(errorMessage);
      Alert.alert('Erreur', errorMessage);
      return false;
    } finally {
      setLoading(false);
    }
  }, [credentials, checkConnection]);

  const logout = useCallback(async (): Promise<void> => {
    if (!user) return;
    
    try {
        if (isOnline) {
            try {
                await AuthService.logoutOnline(user.token);
            } catch (e) {
                console.warn('Déconnexion serveur échouée (normal si pas de réseau)');
            }
        }
        
        await AuthService.logoutOffline(user.id_user);

        console.log('🚪 Déconnexion locale réussie, is_logged_in = 0');
        
    } catch (error) {
        console.error('Erreur déconnexion locale:', error);
    } finally {
        setUser(null);
    }
  }, [user, isOnline]);

  const checkAuth = useCallback(async (): Promise<void> => {
    try {
      const online = await checkConnection();
      const localUser = await UserService.findLoggedUser();
      console.log('🔍 checkAuth - Utilisateur trouvé:', localUser?.username, 'is_logged_in:', localUser?.is_logged_in);
      
      if (localUser) {
        setUser(localUser);
        
        if (online) {
          const now = new Date();
          const expiresAt = new Date(localUser.expires_at);

          if (now > expiresAt) {
            Alert.alert('Session expirée', 'Veuillez vous reconnecter');
            await logout();
          }
        }

      }
    } catch (err) {
      console.error('Erreur vérification auth:', err);
    } finally {
      setIsInitializing(false); 
    }
  }, [checkConnection, logout]);

  const handleCredentials = useCallback( (field: keyof LoginRequest, newValue: string) => {
    setError(null);

    setCredentials(prevCred => ({
      ...prevCred,
      [field]: newValue
    }))
  }, []);

  const handleLogout = useCallback(async () => {
      Alert.alert(
          'Déconnexion',
          'Voulez-vous vraiment vous déconnecter ?',
          [
          {
              text: 'Annuler',
              style: 'cancel',
              onPress: () => console.log('Déconnexion annulée')
          },
          {
              text: 'Déconnecter',
              style: 'destructive',
              onPress: async () => {
              await logout();
              router.replace("/(auth)/login");
              }
          }
          ],
          { cancelable: true }
      );
  }, [logout, router]);

  const resetCredentials = useCallback( () => {
    setError(null);

    setCredentials({
      username: '', 
      password: ''
    });
  }, []);

  return {
    user,
    loading,
    error,
    isOnline,
    credentials,
    isInitializing,

    login,
    logout,
    checkAuth,
    handleCredentials,
    handleLogout,
    resetCredentials,

    isAuthenticated: !!user,
    isFormValid: !!credentials && !!credentials.username.trim() && !!credentials.password.trim()
  };
};