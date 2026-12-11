import uuid from 'react-native-uuid';
import { CreateGerminationDTO } from "../types/dto/germination.dto";
import { Germination } from "../types/entities/monitoring.entity";
import { GerminationRepository } from "../db/repositories/germination.repository";
import { PlottingService } from "./plotting.service";
import { PlottingRepository } from "../db/repositories/plotting.repository";

export const GerminationService = {
    async exists(data: CreateGerminationDTO): Promise<boolean> {
        return await GerminationRepository.exists(data);
    },

    async addGermination(data: CreateGerminationDTO): Promise<string> {
        const exists = await this.exists(data);

        if (exists) {
            throw new Error("Opération déjà enregistrer!");
        }

        const stat = await PlottingService.findStatByUuid(data.uuid_plotting);
        let is_end = 0;
        if (stat) {
            const total_germ = stat.total_germinated + data.quantity;
            if (total_germ === stat.quantity) is_end = 1;
        }

        const germination: Germination = {
            uuid_germination: uuid.v4(),
            date_germination: data.date_germination,
            quantity: data.quantity,
            is_end: is_end,
            uuid_plotting: data.uuid_plotting
        };

        return await GerminationRepository.create(germination);
    },
    
    async findAll(): Promise<Germination[]> {
        const germinations = await GerminationRepository.getAll();
        for (const germ of germinations) {
            const plotting = await PlottingRepository.getByUuid(germ.uuid_plotting);
            germ.plotting = plotting ?? undefined;  
        }
        
        return germinations;
    },

    async findByUuid(uuid: string): Promise<Germination | null> {
        return await GerminationRepository.getByUuid(uuid);
    },

    async qtyCorrect(uuid_plotting: string, qtyGerm: number): Promise<boolean> {
        const qtyNotGerminated = await PlottingService.findTotalNotGerminated(uuid_plotting);

        if (qtyNotGerminated && qtyGerm <= qtyNotGerminated) {
            return true;
        }

        return false;
    },

    async markEnd(uuid: string): Promise<void> {
        await GerminationRepository.markEnd(uuid);
    },

    async countUnsynced(): Promise<number> {
        return await GerminationRepository.countUnsynced();
    },
    
    async findAllUnsynced(): Promise<Germination[]> {
        return await GerminationRepository.getAllUnsynced();
    },
    
    async markSynced(uuids: string[]): Promise<void> {
        await GerminationRepository.markSynced(uuids);
    }
}