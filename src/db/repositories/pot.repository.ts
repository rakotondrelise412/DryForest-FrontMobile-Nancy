import { Pot } from "@/src/types/entities/pot.entity";
import { openDB } from "..";
import { Person } from "@/src/types/entities/user.entity";
import { SQLiteDatabase } from "expo-sqlite";

export const PotRepository = {
    async getAll(): Promise<Pot[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM pot`);
    },

    async getById(id: number): Promise<Pot | null> {
        const db = await openDB();

        return await db.getFirstAsync<Pot>(`SELECT * FROM pot WHERE id_pot = ?`, [id]);
    },

    async save(data: Pot, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `INSERT OR REPLACE INTO pot (id_pot, size) VALUES (?, ?)`, [data.id_pot, data.size]
        );
    },
    
    async delete(id: number, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `DELETE FROM pot WHERE id_pot = ?`, [id]
        );
    }
}