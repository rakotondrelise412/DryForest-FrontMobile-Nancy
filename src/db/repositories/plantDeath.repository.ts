import { CreatePlantDeathDTO } from "@/src/types/dto/plantDeath.dto";
import { PlantDeath } from "@/src/types/entities/monitoring.entity";
import { openDB } from "..";

export const PlantDeathRepository = {
    async create(data: PlantDeath): Promise<string> {
        const db = await openDB();
        
        await db.runAsync(
            `INSERT INTO plant_death(uuid_plant_death, date_plant_death, quantity, uuid_plotting)
             VALUES (?, ?, ?, ?)`,
            [data.uuid_plant_death, data.date_plant_death, data.quantity, data.uuid_plotting]
        );

        return data.uuid_plant_death;
    },

    async getAll(): Promise<PlantDeath[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM plant_death`);
    },

    async getByUuid(uuid: string): Promise<PlantDeath | null> {
        const db = await openDB();

        return await db.getFirstAsync<PlantDeath>(
            `SELECT * FROM plant_death WHERE uuid_plant_death = ?`, [uuid]
        );
    },
    
    async exists(data: CreatePlantDeathDTO): Promise<boolean> {
        const db = await openDB();
    
        const result = await db.getFirstAsync<{count: number}>(
            `SELECT COUNT(*) AS count FROM plant_death WHERE date_plant_death = ? AND uuid_plotting = ?`,
            [data.date_plant_death, data.uuid_plotting]
        );
    
        return !!result && result.count > 0;
    },
    
    async countUnsynced(): Promise<number> {
        const db = await openDB();
        const result = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM plant_death WHERE is_synced = 0'
        );

        return result?.count ?? 0;
    },

    async getAllUnsynced(): Promise<PlantDeath[]> {
        const db = await openDB();
        return await db.getAllAsync('SELECT * FROM plant_death WHERE is_synced = 0');
    },

    async markSynced(uuids: string[]): Promise<void> {
        const db = await openDB();
        const placeholders = uuids.map(() => '?').join(',');
        
        await db.runAsync(
            `UPDATE plant_death SET is_synced = 1 WHERE uuid_plant_death IN (${placeholders})`,
            uuids
        );
    }
}