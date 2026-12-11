import uuid from 'react-native-uuid';
import { PlantDeathRepository } from "../db/repositories/plantDeath.repository";
import { CreatePlantDeathDTO } from "../types/dto/plantDeath.dto";
import { PlantDeath } from "../types/entities/monitoring.entity";
import { PlottingService } from "./plotting.service";

export const PlantDeathService = {
    async exists(data: CreatePlantDeathDTO): Promise<boolean> {
        return await PlantDeathRepository.exists(data);
    },

    async addPlantDeath(data: CreatePlantDeathDTO): Promise<string> {
        const exists = await this.exists(data);

        if (exists) {
            throw new Error("Opération déjà enregistrer!");
        }

        const plantDeath: PlantDeath = {
            uuid_plant_death: uuid.v4(),
            date_plant_death: data.date_plant_death,
            quantity: data.quantity,
            uuid_plotting: data.uuid_plotting
        };

        return await PlantDeathRepository.create(plantDeath);
    },
    
    async findAll(): Promise<PlantDeath[]> {
        const plantDeaths = await PlantDeathRepository.getAll();
        for (const plantDeath of plantDeaths) {
            const plotting = await PlottingService.findByUuid(plantDeath.uuid_plotting);
            plantDeath.plotting = plotting ?? undefined;
        }

        return plantDeaths;
    },
    
    async findByUuid(uuid: string): Promise<PlantDeath | null> {
        return await PlantDeathRepository.getByUuid(uuid);
    },
    
    async qtyCorrect(uuid_plotting: string, qtyDeath: number): Promise<boolean> {
        const qtyGerminated = await PlottingService.findTotalGerminated(uuid_plotting);
    
        if (qtyGerminated && qtyDeath <= qtyGerminated) {
            return true;
        }
    
        return false;
    },

    async countUnsynced(): Promise<number> {
        return await PlantDeathRepository.countUnsynced();
    },
    
    async findAllUnsynced(): Promise<PlantDeath[]> {
        return await PlantDeathRepository.getAllUnsynced();
    },
    
    async markSynced(uuids: string[]): Promise<void> {
        await PlantDeathRepository.markSynced(uuids);
    }
}