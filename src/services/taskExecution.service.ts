import uuid from 'react-native-uuid';
import { AllTasksDTO, CreateTaskExecutionDTO } from "../types/dto/taskExecution.dto";
import { TaskExecution } from "../types/entities/task.entity";
import { TaskExecutionRepository } from "../db/repositories/taskExecution.repository";

export const TaskExecutionService = {
    async existsByWorkDay(data: TaskExecution): Promise<boolean> {
        return await TaskExecutionRepository.existsByWorkDay(data);
    },

    async addTaskExecutions(data: CreateTaskExecutionDTO[], uuidWorkDay: string): Promise<boolean> {
        for (let index = 0; index < data.length; index++) {
            const element = data[index];
            
            const taskExecution: TaskExecution = {
                uuid_task_execution: uuid.v4(),
                id_task: element.id_task,
                quantity: element.quantity,
                uuid_work_day: uuidWorkDay,
                description: element.description ? element.description.trim() : null,
            }

            const exists = await this.existsByWorkDay(taskExecution);
            if (exists) {
                throw new Error("Cette tâche est déjà enregistré pour cette date!");
            }

            await TaskExecutionRepository.create(taskExecution);
        }

        return true;
    },

    async findAllOther(): Promise<TaskExecution[]> {
        return await TaskExecutionRepository.getAllOther();
    },

    async findAll(): Promise<AllTasksDTO[]> {
        return await TaskExecutionRepository.getAll();
    },

    async findAllByWorkDay(uuid: string): Promise<TaskExecution[]> {
        return await TaskExecutionRepository.getAllByWorkDay(uuid);
    },

    async countUnsynced(): Promise<number> {
        return await TaskExecutionRepository.countUnsynced();
    },
    
    async findAllUnsynced(): Promise<TaskExecution[]> {
        return await TaskExecutionRepository.getAllUnsynced();
    },
    
    async markSynced(uuids: string[]): Promise<void> {
        await TaskExecutionRepository.markSynced(uuids);
    }
}