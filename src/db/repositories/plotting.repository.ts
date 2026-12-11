import { Plotting } from "@/src/types/entities/monitoring.entity";
import { openDB } from "..";
import { CreatePlottingDTO, PlottingJoinResultDTO, ViewStatPlotting } from "@/src/types/dto/plotting.dto";
import { PlottingMapper } from "@/src/types/mappers/plotting.mapper";

export const PlottingRepository = {
    async create(data: Plotting): Promise<string> {
        const db = await openDB();

        await db.runAsync(
            `INSERT INTO plotting(uuid_plotting, date_plotting, quantity, ranking, uuid_plot, id_species)
             VALUES (?, ?, ?, ?, ?, ?)`, 
            [data.uuid_plotting, data.date_plotting, data.quantity, data.ranking, data.uuid_plot, data.id_species]
        );

        return data.uuid_plotting;
    },

    async getAll(): Promise<Plotting[]> {
        const db = await openDB();

        const results = await db.getAllAsync<PlottingJoinResultDTO>(`SELECT * FROM v_join_plotting`);

        return results.map(PlottingMapper.formJoinResultToEntity);
    },

    async getAllActiveByPlot(uuid_plot: string): Promise<Plotting[]> {
        const db = await openDB();

        const results = await db.getAllAsync<PlottingJoinResultDTO>(
            `SELECT * FROM v_join_plotting WHERE is_active = ? AND uuid_plot = ?`, [1, uuid_plot]
        );

        return results.map(PlottingMapper.formJoinResultToEntity);
    },

    async getLastRankByPlot(uuid_plot: string): Promise<number | null> {
        const db = await openDB();

        const result = await db.getFirstAsync<{last_rank: number}>(
            `SELECT MAX(p.ranking) as last_rank FROM plotting p WHERE p.is_active = ? AND p.uuid_plot = ?`,
            [1, uuid_plot]
        );

        return result?.last_rank ?? null;
    },

    async getByUuid(uuid: string): Promise<Plotting | null> {
        const db = await openDB();

        const result = await db.getFirstAsync<PlottingJoinResultDTO>(
            `SELECT * FROM v_join_plotting WHERE uuid_plotting = ?`, [uuid]
        );

        if (!result) return null;

        return PlottingMapper.formJoinResultToEntity(result);
    },

    async exists(data: CreatePlottingDTO): Promise<boolean> {
        const db = await openDB();

        const result = await db.getFirstAsync<{count: number}>(
            `SELECT COUNT(*) AS count FROM plotting WHERE date_plotting = ? AND uuid_plot = ? AND id_species = ?`,
            [data.date_plotting, data.uuid_plot, data.id_species]
        );

        return !!result && result.count > 0;
    },

    async getTotalNotGerminated(uuid: string): Promise<number | null> {
        const db = await openDB();

        const result = await db.getFirstAsync<{total_not_germinated: number}>(
            `SELECT total_not_germinated FROM v_stat_plotting WHERE uuid_plotting = ?`, [uuid]
        );

        return result?.total_not_germinated ?? null;
    },

    async getTotalGerminated(uuid: string): Promise<number | null> {
        const db = await openDB();

        const result = await db.getFirstAsync<{total_germinated: number}>(
            `SELECT total_germinated FROM v_stat_plotting WHERE uuid_plotting = ?`, [uuid]
        );

        return result?.total_germinated ?? null;
    },

    async getStatByUuid(uuid: string): Promise<ViewStatPlotting | null> {
        const db = await openDB();

        return await db.getFirstAsync<ViewStatPlotting>(
            `SELECT * FROM v_stat_plotting WHERE uuid_plotting = ?`, [uuid]
        );
    },
    
    async countUnsynced(): Promise<number> {
        const db = await openDB();
        const result = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM plotting WHERE is_synced = 0'
        );

        return result?.count ?? 0;
    },

    async getAllUnsynced(): Promise<Plotting[]> {
        const db = await openDB();
        return await db.getAllAsync('SELECT * FROM plotting WHERE is_synced = 0');
    },

    async markSynced(uuids: string[]): Promise<void> {
        const db = await openDB();
        const placeholders = uuids.map(() => '?').join(',');
        
        await db.runAsync(
            `UPDATE plotting SET is_synced = 1 WHERE uuid_plotting IN (${placeholders})`,
            uuids
        );
    }
}