import uuid from 'react-native-uuid';
import { Pointing } from "../types/entities/pointing.entity";
import { PointingRepository } from "../db/repositories/pointing.repository";
import { CreatePointingDTO, VJoinPointing } from "../types/dto/pointing.dto";

export const PointingService = {
    async exists(data: CreatePointingDTO): Promise<boolean> {
        return await PointingRepository.exists(data);
    },

    async validatePointing(data: CreatePointingDTO): Promise<{isValid: boolean, error?: string}> {
        const lastPointing = await PointingRepository.getLastPointing(data);
        const exists = await this.exists(data);

        if (exists) {
            return {
                isValid: false,
                error: "Pointage déjà existant!"
            };
        }

        if (!lastPointing) {
            if (data.is_entry === 0) {
                return {
                    isValid: false,
                    error: "Impossible de pointer une sortie sans entrée préalable!"
                };
            }
            return {
                isValid: true
            };
        }

        if (lastPointing.is_entry === data.is_entry) {
            const type = data.is_entry === 1 ? "entrée" : "sortie";
            return {
                isValid: false,
                error: `Deux ${type}s consécutifs interdites!`
            }
        }
        
        if (data.time_pointing <= lastPointing.time_pointing) {
            return {
                isValid: false,
                error: "L'heure doit être supérieur à celle de la dernière action!"
            }
        }

        return { isValid: true };
    },

    async addPointing(data: CreatePointingDTO): Promise<string> {
        const validate = await this.validatePointing(data);
        if (!validate.isValid) {
            throw new Error(validate.error);
        }
        
        const pointing: Pointing = {
            uuid_pointing: uuid.v4(),
            time_pointing: data.time_pointing,
            is_entry: data.is_entry,
            id_person: data.id_person,
            uuid_work_day: data.uuid_work_day
        };

        return await PointingRepository.create(pointing);
    },

    async findAll(): Promise<VJoinPointing[]> {
        return await PointingRepository.getAll();
    },

    async findAllByPointing(uuid: string): Promise<Pointing[]> {
        return await PointingRepository.getAllByWorkDay(uuid);
    },

    async countUnsynced(): Promise<number> {
        return await PointingRepository.countUnsynced();
    },
    
    async findAllUnsynced(): Promise<Pointing[]> {
        return await PointingRepository.getAllUnsynced();
    },
    
    async markSynced(uuids: string[]): Promise<void> {
        await PointingRepository.markSynced(uuids);
    }
}