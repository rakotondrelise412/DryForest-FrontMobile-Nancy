import { Observation } from "@/src/types/entities/nurseryObservation.entity";
import { openDB } from "..";
import { CreateObservationDTO } from "@/src/types/dto/nurseryObservation.dto";

export const ObservationRepository = {
    async create(data: Observation): Promise<string> {
        const db = await openDB();

        await db.runAsync(
            `INSERT INTO nursery_observation(uuid_nursery_observation, datetime_observation, description, 
             image, id_site, id_user, id_nursery_type_observation) VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                data.uuid_nursery_observation, data.datetime_observation, data.description,
                data.image, data.id_site, data.id_user, data.id_nursery_type_observation
            ]
        );

        return data.uuid_nursery_observation;
    },
    
    async getAll(): Promise<Observation[]> {
        const db = await openDB();
    
        return await db.getAllAsync(`SELECT * FROM v_join_observation`);
    },
    
    async getByUuid(uuid: string): Promise<Observation | null> {
        const db = await openDB();
    
        return await db.getFirstAsync<Observation>(
            `SELECT * FROM v_join_observation WHERE uuid_nursery_observation = ?`, [uuid]
        );
    },
    
    async exists(data: CreateObservationDTO): Promise<boolean> {
        const db = await openDB();
    
        const result = await db.getFirstAsync<{count: number}>(
            `SELECT COUNT(*) AS count FROM nursery_observation WHERE datetime_observation = ? AND id_nursery_type_observation = ?`,
            [data.datetime_observation, data.id_nursery_type_observation]
        );
    
        return !!result && result.count > 0;
    },
    
    async countUnsynced(): Promise<number> {
        const db = await openDB();
        const result = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM nursery_observation WHERE is_synced = 0'
        );

        return result?.count ?? 0;
    },

    async getAllUnsynced(): Promise<Observation[]> {
        const db = await openDB();
        return await db.getAllAsync('SELECT * FROM nursery_observation WHERE is_synced = 0');
    },

    async markSynced(uuids: string[]): Promise<void> {
        const db = await openDB();
        const placeholders = uuids.map(() => '?').join(',');
        
        await db.runAsync(
            `UPDATE nursery_observation SET is_synced = 1 WHERE uuid_nursery_observation IN (${placeholders})`,
            uuids
        );
    }
}