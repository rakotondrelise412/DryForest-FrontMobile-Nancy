import { Task } from "@/src/types/entities/task.entity";
import { openDB } from "..";
import { SQLiteDatabase } from "expo-sqlite";

export const TaskRepository = {
    async getAll(): Promise<Task[]> {
        const db = await openDB();

        return await db.getAllAsync<Task>(`SELECT * FROM task`);
    },

    async getById(id: number): Promise<Task | null> {
        const db = await openDB();

        return await db.getFirstAsync<Task>(`SELECT * FROM task WHERE id_task = ?`, [id]);
    },

    async getOtherTask(): Promise<Task | null> {
        const db = await openDB();

        return await db.getFirstAsync<Task>(
            `SELECT * FROM task WHERE name = ?`, ['Autre']
        );
    },

    async save(data: Task, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `INSERT OR REPLACE INTO task (id_task, name, input_type) VALUES (?, ?, ?)`, [data.id_task, data.name, data.input_type]
        );
    },
    
    async delete(id: number, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `DELETE FROM task WHERE id_task = ?`, [id]
        );
    }
}