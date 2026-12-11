import { RoleRepository } from "../db/repositories/role.repository";
import { Role } from "../types/entities/user.entity";

export const RoleService = {
    async findAll(): Promise<Role[]> {
        return await RoleRepository.getAll();
    },

    async findById(id: number): Promise<Role> {
        const role = await RoleRepository.getById(id);

        if (!role) {
            throw new Error("Rôle d'utilisateur introuvable!");
        }

        return role;
    },

    async addRole(role: Role): Promise<void> {
        await RoleRepository.create(role);
    }
}