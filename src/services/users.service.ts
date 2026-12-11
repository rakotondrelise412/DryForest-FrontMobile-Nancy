import { UserRepository } from "../db/repositories/user.repository";
import { LoginResponse } from "../types/dto/auth.dto";
import { Users } from "../types/entities/user.entity";

export const UserService = {
    async findById(id: number): Promise<Users> {
        const user = await UserRepository.getById(id);

        if (!user) {
            throw new Error("Utilisateur introuvable");
        }

        return user;
    },

    async findByUsername(username: string): Promise<Users> {
        const user = await UserRepository.getByUsername(username);

        if (!user) {
            throw new Error("Utilisateur introuvable");
        }

        return user;
    },

    async findLoggedUser(): Promise<Users | null> {
        return await UserRepository.getLoggedUser();
    },

    async findIdSite(): Promise<number | null> {
        return await UserRepository.getIdSite();
    },

    async changeStatus(id_user: number, connected: boolean): Promise<void> {
        await UserRepository.changeStatus(id_user, connected);
    },

    findUserRole(user: LoginResponse | Users | null): string | null {
        if (!user) return null;

        if ('role' in user) {
            return user.role
        }

        if (user.person?.role?.name) {
            return user.person.role.name;
        }
        
        return null;
    }
}