import uuid from 'react-native-uuid';
import { CreatePlottingDTO, ViewStatPlotting } from "../types/dto/plotting.dto";
import { Plotting } from "../types/entities/monitoring.entity";
import { PlottingRepository } from "../db/repositories/plotting.repository";

export const PlottingService = {
    async exists(data: CreatePlottingDTO): Promise<boolean> {
        return await PlottingRepository.exists(data);
    },

    async addPlotting(data: CreatePlottingDTO): Promise<string> {
        const exists = await this.exists(data);
        const last_rank = this.findLastRankByPlot(data.uuid_plot);
        let rank = 1;

        if (exists) {
            throw new Error("Opération déjà enregistré!");
        }

        if (last_rank === null) {
            rank = last_rank + 1;
        } 

        const plotting: Plotting = {
            uuid_plotting: uuid.v4(),
            date_plotting: data.date_plotting,
            quantity: data.quantity,
            ranking: rank,
            uuid_plot: data.uuid_plot,
            id_species: data.id_species
        };

        return await PlottingRepository.create(plotting);
    },

    async findAll(): Promise<Plotting[]> {
        return await PlottingRepository.getAll();
    },

    async findAllActiveByPlot(uuid_plot: string): Promise<Plotting[]> {
        return await PlottingRepository.getAllActiveByPlot(uuid_plot);
    },

    async findLastRankByPlot(uuid_plot: string): Promise<number | null> {
        return await PlottingRepository.getLastRankByPlot(uuid_plot);
    },

    async findByUuid(uuid: string): Promise<Plotting | null> {
        return await PlottingRepository.getByUuid(uuid);
    },

    async findTotalNotGerminated(uuid_plot: string): Promise<number | null> {
        return await PlottingRepository.getTotalNotGerminated(uuid_plot);
    },

    async findTotalGerminated(uuid_plot: string): Promise<number | null> {
        return await PlottingRepository.getTotalGerminated(uuid_plot);
    },

    async findStatByUuid(uuid: string): Promise<ViewStatPlotting | null> {
        return await PlottingRepository.getStatByUuid(uuid);
    },

    async countUnsynced(): Promise<number> {
        return await PlottingRepository.countUnsynced();
    },
    
    async findAllUnsynced(): Promise<Plotting[]> {
        return await PlottingRepository.getAllUnsynced();
    },
    
    async markSynced(uuids: string[]): Promise<void> {
        await PlottingRepository.markSynced(uuids);
    }
}