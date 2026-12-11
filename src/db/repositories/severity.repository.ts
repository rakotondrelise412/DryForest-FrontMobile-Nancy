import { Severity } from "@/src/types/entities/severity.entity";
import { openDB } from "..";
import { SQLiteDatabase } from "expo-sqlite";

export const SeverityRepository = {
    async getAll(): Promise<Severity[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM severity`);
    },

    async getById(id: number): Promise<Severity | null> {
        const db = await openDB();

        return await db.getFirstAsync<Severity>(`SELECT * FROM severity WHERE id_severity = ?`, [id]);
    },

    async save(data: Severity, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `INSERT OR REPLACE INTO severity (id_severity, name) VALUES (?, ?)`, [data.id_severity, data.name]
        );
    },
    
    async delete(id: number, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `DELETE FROM severity WHERE id_severity = ?`, [id]
        );
    }    
}