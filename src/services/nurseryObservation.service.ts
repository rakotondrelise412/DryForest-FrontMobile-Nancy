import uuid from 'react-native-uuid';
import { Observation } from "../types/entities/nurseryObservation.entity";
import { ObservationRepository } from "../db/repositories/nurseryObservation.repository";
import { CreateObservationDTO } from "../types/dto/nurseryObservation.dto";
import { UserService } from "./users.service";

export const ObservationService = {
    async exists(data: CreateObservationDTO): Promise<boolean> {
        return await ObservationRepository.exists(data);
    },

    async addObservation(data: CreateObservationDTO): Promise<string> {
        const exists = await this.exists(data);

        const idSite = await UserService.findIdSite();
        const user = await UserService.findLoggedUser();

        if (exists) {
            throw new Error("Observation déjà enregistré!");
            
        }

        if (!idSite) {
            throw new Error("Aucun site associé!");
        }
        if (!user) {
            throw new Error("Aucun utilisateur trouvé!");
        }

        const observation: Observation = {
            uuid_nursery_observation: uuid.v4(),
            datetime_observation: data.datetime_observation,
            description: data.description,
            image: data.image,
            id_site: idSite,
            id_user: user.id_user,
            id_nursery_type_observation: data.id_nursery_type_observation
        };

        return await ObservationRepository.create(observation);
    },
    
    async findAll(): Promise<Observation[]> {
        return await ObservationRepository.getAll();
    }, 
    
    async findByUuid(uuid: string): Promise<Observation | null> {
        return await ObservationRepository.getByUuid(uuid);
    },

    async countUnsynced(): Promise<number> {
        return await ObservationRepository.countUnsynced();
    },
    
    async findAllUnsynced(): Promise<Observation[]> {
        return await ObservationRepository.getAllUnsynced();
    },
    
    async markSynced(uuids: string[]): Promise<void> {
        await ObservationRepository.markSynced(uuids);
    }
}