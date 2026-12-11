import uuid from 'react-native-uuid';
import { WorkDay } from "../types/entities/workDay.entity";
import { WorkDayRepository } from "../db/repositories/workDay.repository";
import { UserService } from "./users.service";

export const WorkDayService = {
    async existsByDate(date: string): Promise<boolean> {
        return await WorkDayRepository.existsByDate(date);
    },

    async addWorkDay(date: string): Promise<string> {
        const work_day = await this.findByDate(date);
        if (work_day) {
            return work_day.uuid_work_day;
        }

        const idSite = await UserService.findIdSite();

        if (!idSite) {
            throw new Error("Aucun site associé!");
        }

        const workDay: WorkDay = {
            uuid_work_day: uuid.v4(),
            date_work_day: date,
            id_site: idSite
        };

        return await WorkDayRepository.create(workDay);
    },

    async findAll(): Promise<WorkDay[]> {
        return await WorkDayRepository.getAll();
    },

    async findLast(): Promise<WorkDay | null> {
        return await WorkDayRepository.getLast();
    },

    async findByDate(date: string): Promise<WorkDay | null> {
        return await WorkDayRepository.getByDate(date);
    },
        
    async countUnsynced(): Promise<number> {
        return await WorkDayRepository.countUnsynced();
    },
    
    async findAllUnsynced(): Promise<WorkDay[]> {
        return await WorkDayRepository.getAllUnsynced();
    },
    
    async markSynced(uuids: string[]): Promise<void> {
        await WorkDayRepository.markSynced(uuids);
    }
}