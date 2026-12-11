import { Users } from "@/src/types/entities/user.entity";
import { openDB } from "..";
import { UsersJoinResult } from "@/src/types/dto/users.dto";
import { UsersMapper } from "@/src/types/mappers/users.mapper";

export const UserRepository = {
    async getById(id: number): Promise<Users | null> {
        const db = await openDB();

        const result = await db.getFirstAsync<UsersJoinResult>(`SELECT * FROM v_join_users WHERE id_user = ?`, [id]);

        if (!result) return null;

        return UsersMapper.fromJoinResultToEntity(result);
    },
    
    async getByUsername(username: string): Promise<Users | null> {
        const db = await openDB();

        const result = await db.getFirstAsync<UsersJoinResult>(`SELECT * FROM v_join_users WHERE username = ?`, [username]);

        if(!result) return null;

        return UsersMapper.fromJoinResultToEntity(result);
    },

    async getLoggedUser(): Promise<Users | null> {
        const db = await openDB();

        const result = await db.getFirstAsync<UsersJoinResult>(`SELECT * FROM v_join_users WHERE is_logged_in = 1 LIMIT 1`);

        if(!result) return null;

        return UsersMapper.fromJoinResultToEntity(result);
    },

    async getIdSite(): Promise<number | null> {
        const db = await openDB();

        const result = await db.getFirstAsync<{id_site: number}>(
            `SELECT p.id_site FROM users u JOIN person p ON u.id_person = p.id_person WHERE u.is_logged_in = 1 LIMIT 1`
        );

        return result?.id_site ??null;
    },

    async createOrUpdateUsers(users: Users): Promise<Users | null> {
        const db = await openDB();

        await db.runAsync(
            `INSERT OR REPLACE INTO users (id_user, username, password_hash, salt, token, expires_at, id_person, is_logged_in) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [users.id_user, users.username, users.password_hash, users.salt, users.token, users.expires_at, users.id_person, users.is_logged_in]
        );

        return users;
    },

    async changeStatus(id_user: number, connected: boolean): Promise<void> {
        const db = await openDB();

        await db.runAsync(
            `UPDATE users SET is_logged_in = ? WHERE id_user = ?`, [connected ? 1 : 0, id_user]
        );
    }
}