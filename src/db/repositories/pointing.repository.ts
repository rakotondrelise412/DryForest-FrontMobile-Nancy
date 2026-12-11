import { Pointing } from "@/src/types/entities/pointing.entity";
import { openDB } from "..";
import { CreatePointingDTO, VJoinPointing } from "@/src/types/dto/pointing.dto";

export const PointingRepository = {
    async create(data: Pointing): Promise<string> {
        const db = await openDB();

        await db.runAsync(
            `INSERT INTO pointing(uuid_pointing, time_pointing, is_entry, id_person, uuid_work_day)
             VALUES (?, ?, ?, ?, ?)`,
            [data.uuid_pointing, data.time_pointing, data.is_entry, data.id_person, data.uuid_work_day]);

        return data.uuid_pointing;
    },

    async getAll(): Promise<VJoinPointing[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM v_join_pointing`);
    },

    async getAllByWorkDay(uuid: string): Promise<Pointing[]> {
        const db = await openDB();

        return await db.getAllAsync(
            `SELECT * FROM pointing WHERE uuid_work_day = ?`, [uuid]
        );
    },

    async exists(data: CreatePointingDTO): Promise<boolean> {
        const db = await openDB();

        const result = await db.getFirstAsync<{count: number}>(
            `SELECT COUNT(*) AS count FROM pointing WHERE time_pointing = ? AND is_entry = ? AND id_person = ? AND uuid_work_day = ?`, 
            [data.time_pointing, data.is_entry, data.id_person, data.uuid_work_day]
        );

        return !!result && result.count > 0;
    },

    async getLastPointing(data: CreatePointingDTO): Promise<Pointing | null> {
        const db = await openDB();

        return await db.getFirstAsync<Pointing>(
            `SELECT * FROM pointing WHERE id_person = ? AND uuid_work_day = ? ORDER BY time_pointing DESC LIMIT 1`,
            [data.id_person, data.uuid_work_day]
        );
    },
    
    async countUnsynced(): Promise<number> {
        const db = await openDB();
        const result = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM pointing WHERE is_synced = 0'
        );

        return result?.count ?? 0;
    },

    async getAllUnsynced(): Promise<Pointing[]> {
        const db = await openDB();
        return await db.getAllAsync('SELECT * FROM pointing WHERE is_synced = 0');
    },

    async markSynced(uuids: string[]): Promise<void> {
        const db = await openDB();
        const placeholders = uuids.map(() => '?').join(',');
        
        await db.runAsync(
            `UPDATE pointing SET is_synced = 1 WHERE uuid_pointing IN (${placeholders})`,
            uuids
        );
    }
}