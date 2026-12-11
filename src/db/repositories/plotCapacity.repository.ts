import { PlotCapacity } from "@/src/types/entities/plot.entity";
import { openDB } from "..";
import { CapacityTotalDTO } from "@/src/types/dto/plotCapacity.dto";

export const PlotCapacityRepository = {
    async create(data: PlotCapacity): Promise<string> {
        const db = await openDB();

        await db.runAsync(
            `INSERT INTO plot_capacity(uuid_plot_capacity, quantity, id_pot, uuid_plot) VALUES (?, ?, ?, ?)`,
            [data.uuid_plot_capacity, data.quantity, data.id_pot, data.uuid_plot]
        );

        return data.uuid_plot_capacity;
    }, 

    async getAll(): Promise<PlotCapacity[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM plot_capacity`);
    },

    async getByUuid(uuid: string): Promise<PlotCapacity | null> {
        const db = await openDB();

        return await db.getFirstAsync<PlotCapacity>(`SELECT * FROM plot_capacity WHERE uuid_plot_capacity = ?`, [uuid])
    },

    async getAllActive(): Promise<PlotCapacity[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM plot_capacity WHERE is_active = 1`);
    },
    
    async getActive(uuid_plot: string): Promise<PlotCapacity | null> {
        const db = await openDB();
        
        return await db.getFirstAsync<PlotCapacity>(
            `SELECT * FROM plot_capacity WHERE uuid_plot = ? AND is_active = 1`, [uuid_plot]
        );
    }, 
    
    async getByPlotAndPot(uuid_plot: string, id_pot: number): Promise<PlotCapacity | null> {
        const db = await openDB();
        
        return await db.getFirstAsync<PlotCapacity>(
            `SELECT * FROM plot_capacity WHERE id_pot = ? AND uuid_plot = ?`,
            [id_pot, uuid_plot]
        );
    },

    async statusControl(uuid: string, is_active: boolean) {
        const db = await openDB();
    
        await db.runAsync(
            `UPDATE plot_capacity SET is_active = ? WHERE uuid_plot_capacity = ?`, [is_active ? 1 : 0, uuid]
        );
    },

    async getTotalCapacity(): Promise<CapacityTotalDTO | null> {
        const db = await openDB();

        return await db.getFirstAsync<CapacityTotalDTO>(
            `SELECT * FROM v_capacity_total`
        );
    },
    
    async countUnsynced(): Promise<number> {
        const db = await openDB();
        const result = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM plot_capacity WHERE is_synced = 0'
        );

        return result?.count ?? 0;
    },

    async getAllUnsynced(): Promise<PlotCapacity[]> {
        const db = await openDB();
        return await db.getAllAsync('SELECT * FROM plot_capacity WHERE is_synced = 0');
    },

    async markSynced(uuids: string[]): Promise<void> {
        const db = await openDB();
        const placeholders = uuids.map(() => '?').join(',');
        
        await db.runAsync(
            `UPDATE plot_capacity SET is_synced = 1 WHERE uuid_plot_capacity IN (${placeholders})`,
            uuids
        );
    }
}