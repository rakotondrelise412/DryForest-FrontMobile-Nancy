import { WorkDay } from "@/src/types/entities/workDay.entity";
import { openDB } from "..";
import { WorkDayJoinResultDTO } from "@/src/types/dto/workDay.dto";
import { WorkDayMapper } from "@/src/types/mappers/workDay.mapper";

export const WorkDayRepository = {
    async create(data: WorkDay): Promise<string> {
        const db = await openDB();

        await db.runAsync(`INSERT INTO work_day(uuid_work_day, date_work_day, id_site) VALUES (?, ?, ?)`
                          , [data.uuid_work_day, data.date_work_day, data.id_site]);

        return data.uuid_work_day;
    },

    async getAll(): Promise<WorkDay[]> {
        const db = await openDB();

        const results = await db.getAllAsync<WorkDayJoinResultDTO>(
            `SELECT w.*, s.id_site as site_id, s.name as name_site FROM work_day w
             INNER JOIN site s ON w.id_site = s.id_site`
        );

        return results.map(WorkDayMapper.fromJoinResultToEntity);
    },

    async getLast(): Promise<WorkDay | null> {
        const db = await openDB();

        const result = await db.getFirstAsync<WorkDayJoinResultDTO>(
            `SELECT w.*, s.id_site as site_id, s.name as name_site FROM work_day w
             INNER JOIN site s ON w.id_site = s.id_site ORDER BY w.date_work_day DESC limit 1`
        )

        if (!result) return null;

        return WorkDayMapper.fromJoinResultToEntity(result);
    },

    async getByDate(date: string): Promise<WorkDay | null> {
        const db = await openDB();

        const result = await db.getFirstAsync<WorkDayJoinResultDTO>(
            `SELECT w.*, s.id_site as site_id, s.name as name_site FROM work_day w
             INNER JOIN site s ON w.id_site = s.id_site WHERE w.date_work_day = ?`, [date]
        )

        if (!result) return null;

        return WorkDayMapper.fromJoinResultToEntity(result);
    },

    async existsByDate(date: string): Promise<boolean> {
        const db = await openDB();

        const result = await db.getFirstAsync<{exist_data: number}>(
            `SELECT EXISTS(SELECT 1 FROM work_day WHERE date_work_day = ?) AS exists_data`, [date]
        );

        return !!result && result.exist_data === 1;
    },
    
    async countUnsynced(): Promise<number> {
        const db = await openDB();
        const result = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM work_day WHERE is_synced = 0'
        );

        return result?.count ?? 0;
    },

    async getAllUnsynced(): Promise<WorkDay[]> {
        const db = await openDB();
        return await db.getAllAsync('SELECT * FROM work_day WHERE is_synced = 0');
    },

    async markSynced(uuids: string[]): Promise<void> {
        const db = await openDB();
        const placeholders = uuids.map(() => '?').join(',');

        await db.runAsync(
            `UPDATE work_day SET is_synced = 1 WHERE uuid_work_day IN (${placeholders})`,
            uuids
        );
    }

}