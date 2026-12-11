import { TypeIncident } from "@/src/types/entities/nurseryIncident.entity";
import { openDB } from "..";
import { SQLiteDatabase } from "expo-sqlite";

export const TypeIncidentRepository = {
    async getAll(): Promise<TypeIncident[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM nursery_type_incident`);
    },

    async getById(id: number): Promise<TypeIncident | null> {
        const db = await openDB();

        return await db.getFirstAsync<TypeIncident>(`SELECT * FROM nursery_type_incident WHERE id_nursery_type_incident = ?`, [id]);
    },

    async save(data: TypeIncident, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `INSERT OR REPLACE INTO nursery_type_incident (id_nursery_type_incident, name) 
             VALUES (?, ?)`, [data.id_nursery_type_incident, data.name]
        );
    },
    
    async delete(id: number, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `DELETE FROM nursery_type_incident WHERE id_nursery_type_incident = ?`, [id]
        );
    }
}