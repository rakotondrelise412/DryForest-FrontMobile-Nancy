import { TaskExecution } from "@/src/types/entities/task.entity";
import { openDB } from "..";
import { AllTasksDTO, CreateTaskExecutionDTO } from "@/src/types/dto/taskExecution.dto";

export const TaskExecutionRepository = {
    async create(data: TaskExecution): Promise<string> {
        const db = await openDB();

        await db.runAsync(
            `INSERT INTO task_execution(uuid_task_execution, quantity, id_task, uuid_work_day, description) 
             VALUES (?, ?, ?, ?, ?)`, 
             [data.uuid_task_execution, data.quantity, data.id_task, data.uuid_work_day, data.description]
        );

        return data.uuid_task_execution;
    },

    async getAllOther(): Promise<TaskExecution[]> {
        const db = await openDB();

        return await db.getAllAsync<TaskExecution>(`SELECT * FROM v_join_task_execution`);
    },

    async getAll(): Promise<AllTasksDTO[]> {
        const db = await openDB();

        return await db.getAllAsync<AllTasksDTO>(`SELECT * FROM v_all_tasks`);
    },

    async getAllByWorkDay(uuid: string): Promise<TaskExecution[]> {
        const db = await openDB();

        return await db.getAllAsync<TaskExecution>(
            `SELECT * FROM v_join_task_execution WHERE uuid_work_day = ?`, [uuid]
        );
    },

    async existsByWorkDay(data: TaskExecution): Promise<boolean> {
        const db = await openDB();

        const result = await db.getFirstAsync<{exists_data: number}>(
            `SELECT EXISTS(SELECT 1 FROM task_execution WHERE uuid_work_day = ? AND id_task = ? AND 
             ((description IS NULL AND ? IS NULL) OR description = ?) ) AS exists_data`, 
            [data.uuid_work_day, data.id_task, data.description]
        );

        return !!result && result.exists_data === 1;
    },
    
    async countUnsynced(): Promise<number> {
        const db = await openDB();
        const result = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM task_execution WHERE is_synced = 0'
        );

        return result?.count ?? 0;
    },

    async getAllUnsynced(): Promise<TaskExecution[]> {
        const db = await openDB();
        return await db.getAllAsync('SELECT * FROM task_execution WHERE is_synced = 0');
    },

    async markSynced(uuids: string[]): Promise<void> {
        const db = await openDB();
        const placeholders = uuids.map(() => '?').join(',');
        
        await db.runAsync(
            `UPDATE task_execution SET is_synced = 1 WHERE uuid_task_execution IN (${placeholders})`,
            uuids
        );
    }
}