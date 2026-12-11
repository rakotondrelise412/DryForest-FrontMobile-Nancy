import { Germination } from "@/src/types/entities/monitoring.entity";
import { openDB } from "..";
import { CreateGerminationDTO } from "@/src/types/dto/germination.dto";

export const GerminationRepository = {
    async create(data: Germination): Promise<string> {
        const db = await openDB();
        
        await db.runAsync(
            `INSERT INTO germination(uuid_germination, date_germination, quantity, is_end, uuid_plotting)
             VALUES (?, ?, ?, ?, ?)`,
            [data.uuid_germination, data.date_germination, data.quantity, data.is_end, data.uuid_plotting]
        );

        return data.uuid_germination;
    },

    async getAll(): Promise<Germination[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM germination`);
    },

    async getByUuid(uuid: string): Promise<Germination | null> {
        const db = await openDB();

        return await db.getFirstAsync<Germination>(
            `SELECT * FROM germination WHERE uuid_germination = ?`, [uuid]
        );
    },

    async exists(data: CreateGerminationDTO): Promise<boolean> {
        const db = await openDB();

        const result = await db.getFirstAsync<{count: number}>(
            `SELECT COUNT(*) AS count FROM germination WHERE date_germination = ? AND uuid_plotting = ?`,
            [data.date_germination, data.uuid_plotting]
        );

        return !!result && result.count > 0;
    },

    async markEnd(uuid: string): Promise<void> {
        const db = await openDB();

        await db.runAsync(
            `UPDATE germination SET is_end = 1 WHERE uuid_germination = ?`, [uuid]
        );
    },
    
    async countUnsynced(): Promise<number> {
        const db = await openDB();
        const result = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM germination WHERE is_synced = 0'
        );

        return result?.count ?? 0;
    },

    async getAllUnsynced(): Promise<Germination[]> {
        const db = await openDB();
        return await db.getAllAsync('SELECT * FROM germination WHERE is_synced = 0');
    },

    async markSynced(uuids: string[]): Promise<void> {
        const db = await openDB();
        const placeholders = uuids.map(() => '?').join(',');
        
        await db.runAsync(
            `UPDATE germination SET is_synced = 1 WHERE uuid_germination IN (${placeholders})`,
            uuids
        );
    }
}