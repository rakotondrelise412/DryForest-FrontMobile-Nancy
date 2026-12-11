import { SQLiteDatabase } from "expo-sqlite";
import { TaskRepository } from "../db/repositories/task.repository";
import { Task } from "../types/entities/task.entity";
import { openDB } from "../db";

export const TaskService = {
    async findAll(): Promise<Task[]> {
        return await TaskRepository.getAll();
    },

    async findById(id: number): Promise<Task | null> {
        return await TaskRepository.getById(id);
    },

    async findOtherTask(): Promise<Task | null> {
        return await TaskRepository.getOtherTask();
    },

    async save(task: Task, db: SQLiteDatabase): Promise<void> {
        await TaskRepository.save(task, db);
    },
    
    async delete(id_task: number, db: SQLiteDatabase): Promise<void> {
        await TaskRepository.delete(id_task, db);
    },
    
    async saveAll(tasks: Task[]) {
        const db = await openDB();
    
        try {
            await db.withTransactionAsync(async () => {
                for(const task of tasks) {
                    if (task.isDeleted) {
                        await this.delete(task.id_task, db);
                    } 
                    else {
                        task.input_type = task.input_type.toUpperCase();
                        await this.save(task, db);
                    }
                }
            });

            console.log(`task: ${await this.findAll()}`);
        } catch (error) {
            console.error("Erreur durant la transaction de synchro", error);
            throw error;
        }
    }
}