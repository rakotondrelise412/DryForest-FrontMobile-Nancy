import { TypeObservation } from "@/src/types/entities/nurseryObservation.entity";
import { openDB } from "..";
import { SQLiteDatabase } from "expo-sqlite";

export const TypeObservationRepository = {
    async getAll(): Promise<TypeObservation[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM nursery_type_observation`);
    },

    async getById(id: number): Promise<TypeObservation | null> {
        const db = await openDB();

        return await db.getFirstAsync<TypeObservation>(`SELECT * FROM nursery_type_observation WHERE id_nursery_type_observation = ?`, [id]);
    },

    async save(data: TypeObservation, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `INSERT OR REPLACE INTO nursery_type_observation (id_nursery_type_observation, name) 
             VALUES (?, ?)`, [data.id_nursery_type_observation, data.name]
        );
    },
    
    async delete(id: number, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `DELETE FROM nursery_type_observation WHERE id_nursery_type_observation = ?`, [id]
        );
    }
}