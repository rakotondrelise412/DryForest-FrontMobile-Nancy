import uuid from 'react-native-uuid';
import { CreatePlotDTO, ViewPlotCapacity } from "../types/dto/plot.dto";
import { UserService } from "./users.service";
import { Plot } from "../types/entities/plot.entity";
import { PlotRepository } from "../db/repositories/plot.repository";

export const PlotService = {
    async exists(name: string): Promise<boolean> {
        return await PlotRepository.exists(name);
    },

    async addPlot(data: CreatePlotDTO): Promise<string> {
        const idSite = await UserService.findIdSite();
        const exists = await this.exists(data.name);

        if (exists) {
            throw new Error(`${data.name} existe déjà!`);
        }

        if (!idSite) {
            throw new Error("Aucun site associé!");
        }

        const plot: Plot = {
            uuid_plot: uuid.v4(),
            name: data.name.trim(),
            width: data.width,
            length: data.length,
            id_site: idSite
        };

        return await PlotRepository.create(plot);
    },

    async findAll(): Promise<Plot[]> {
        return await PlotRepository.getAll();
    },

    async findAllInactive(): Promise<Plot[]> {
        return await PlotRepository.getAllByStatus('INACTIVE');
    },

    async findAllWithCapacity(): Promise<ViewPlotCapacity[]> {
        return await PlotRepository.getAllWithCapacity();
    },

    async findAllFree(): Promise<ViewPlotCapacity[]> {
        return await PlotRepository.getAllFree();
    },

    async findAllActiveGerm(): Promise<Plot[]> {
        return await PlotRepository.getAllActiveGerm();
    },

    async findAllActiveDeath(): Promise<Plot[]> {
        return await PlotRepository.getAllActiveDeath();
    },

    async findAllActive(): Promise<Plot[]> {
        return await PlotRepository.getAllByStatus('ACTIVE');
    },

    async findByUuid(uuid: string): Promise<Plot | null> {
        return await PlotRepository.getByUuid(uuid); 
    },

    async findFreeByUuid(uuid: string): Promise<ViewPlotCapacity | null> {
        return await PlotRepository.getFreeByUuid(uuid); 
    },

    async qtyCorrect(uuid: string, quantity: number): Promise<boolean> {
        const plot = await this.findFreeByUuid(uuid);

        if (plot && plot.free_capacity >= quantity) {
            return true;
        }

        return false;
    },

    async countUnsynced(): Promise<number> {
        return await PlotRepository.countUnsynced();
    },
    
    async findAllUnsynced(): Promise<Plot[]> {
        return await PlotRepository.getAllUnsynced();
    },
    
    async markSynced(uuids: string[]): Promise<void> {
        await PlotRepository.markSynced(uuids);
    }
}