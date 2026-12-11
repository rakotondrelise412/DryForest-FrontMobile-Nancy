import { ViewPlotCapacity } from "@/src/types/dto/plot.dto";
import { openDB } from "..";
import { Plot } from "@/src/types/entities/plot.entity";

export const PlotRepository = {
    async create(data: Plot): Promise<string> {
        const db = await openDB();

        await db.runAsync(
            `INSERT INTO plot(uuid_plot, name, width, length, id_site) VALUES (?, ?, ?, ?, ?)`,
            [data.uuid_plot, data.name, data.width, data.length, data.id_site]
        );

        return data.uuid_plot;
    },

    async getAll(): Promise<Plot[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM plot`);
    },

    async getAllWithCapacity(): Promise<ViewPlotCapacity[]> {
        const db = await openDB();

        return await db.getAllAsync<ViewPlotCapacity>(`SELECT * FROM v_plot_capacity`);
    },

    async getAllFree(): Promise<ViewPlotCapacity[]> {
        const db = await openDB();

        return await db.getAllAsync<ViewPlotCapacity>(`SELECT * FROM v_plot_capacity WHERE free_capacity > 0`);
    },

    async getAllActiveGerm(): Promise<Plot[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM v_plot_active_germination`);
    },

    async getAllActiveDeath(): Promise<Plot[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM v_plot_active_death`);
    },

    async getAllByStatus(status: string): Promise<Plot[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM v_plot_status WHERE status = ?`, [status]);
    },

    async getByUuid(uuid: string): Promise<Plot | null> {
        const db = await openDB();

        return await db.getFirstAsync<Plot>(`SELECT * FROM plot WHERE uuid_plot = ?`, [uuid]); 
    },

    async getFreeByUuid(uuid: string): Promise<ViewPlotCapacity | null> {
        const db = await openDB();

        return await db.getFirstAsync<ViewPlotCapacity>(
            `SELECT * FROM v_plot_capacity WHERE free_capacity > 0 AND uuid_plot = ?`, [uuid]
        ); 
    },

    async exists(name: string): Promise<boolean> {
        const db = await openDB();

        const result = await db.getFirstAsync<{count: number}>(
            `SELECT COUNT(*) AS count FROM plot WHERE name = ?`, [name]
        );

        return !!result && result.count > 0;
    },
    
    async countUnsynced(): Promise<number> {
        const db = await openDB();
        const result = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM plot WHERE is_synced = 0'
        );

        return result?.count ?? 0;
    },

    async getAllUnsynced(): Promise<Plot[]> {
        const db = await openDB();
        return await db.getAllAsync('SELECT * FROM plot WHERE is_synced = 0');
    },

    async markSynced(uuids: string[]): Promise<void> {
        const db = await openDB();
        const placeholders = uuids.map(() => '?').join(',');
        
        await db.runAsync(
            `UPDATE plot SET is_synced = 1 WHERE uuid_plot IN (${placeholders})`,
            uuids
        );
    }
}