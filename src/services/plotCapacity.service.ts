import uuid from 'react-native-uuid';
import { PlotCapacity } from "../types/entities/plot.entity";
import { CapacityTotalDTO, CreatePlotCapacityDTO } from "../types/dto/plotCapacity.dto";
import { PlotCapacityRepository } from "../db/repositories/plotCapacity.repository";

export const PlotCapacityService = {
    async addPlotCapacity(data: CreatePlotCapacityDTO): Promise<{uuid?: string, status: string}> {
        const pcActive = await this.findActive(data.uuid_plot);
        let status = 'created';
        
        if (pcActive) {
            if (pcActive.id_pot === data.id_pot) {
                return {
                    status: 'ignored'
                };
            }
            status = 'updated';
            await this.statusControl(pcActive.uuid_plot_capacity, false);
            const exists = await this.findByPlotAndPot(data.uuid_plot, data.id_pot);
            if (exists) {
                const uuid_pc = exists.uuid_plot_capacity;
                await this.statusControl(uuid_pc, true);
    
                return {
                    uuid: uuid_pc,
                    status: status
                };
            }
        }

        const plotCapacity: PlotCapacity = {
            uuid_plot_capacity: uuid.v4(),
            quantity: data.quantity,
            id_pot: data.id_pot,
            uuid_plot: data.uuid_plot
        };

        return {
            uuid: await PlotCapacityRepository.create(plotCapacity),
            status: status
        };
    },
    
    async findAll(): Promise<PlotCapacity[]> {
        return await PlotCapacityRepository.getAll();
    },

    async findByUuid(uuid: string): Promise<PlotCapacity | null> {
        return await PlotCapacityRepository.getByUuid(uuid);
    },
    
    async findAllActive(): Promise<PlotCapacity[]> {
        return await PlotCapacityRepository.getAllActive();
    },

    async findActive(uuid_plot: string): Promise<PlotCapacity | null> {
        return await PlotCapacityRepository.getActive(uuid_plot);
    },

    async findByPlotAndPot(uuid_plot: string, id_pot: number): Promise<PlotCapacity | null> {
        return await PlotCapacityRepository.getByPlotAndPot(uuid_plot, id_pot);
    },

    async statusControl(uuid: string, is_active: boolean) {
        await PlotCapacityRepository.statusControl(uuid, is_active);
    },

    async findCapacityTotal(): Promise<CapacityTotalDTO | null> {
        return PlotCapacityRepository.getTotalCapacity();
    },

    async countUnsynced(): Promise<number> {
        return await PlotCapacityRepository.countUnsynced();
    },
    
    async findAllUnsynced(): Promise<PlotCapacity[]> {
        return await PlotCapacityRepository.getAllUnsynced();
    },
    
    async markSynced(uuids: string[]): Promise<void> {
        await PlotCapacityRepository.markSynced(uuids);
    }
}