import uuid from 'react-native-uuid';
import { Incident } from "../types/entities/nurseryIncident.entity";
import { IncidentRepository } from "../db/repositories/nurseryIncident.repository";
import { CreateIncidentDTO } from "../types/dto/nurseryIncident.dto";
import { UserService } from "./users.service";

export const IncidentService = {
    async exists(data: CreateIncidentDTO): Promise<boolean> {
        return await IncidentRepository.exists(data);
    },

    async addIncident(data: CreateIncidentDTO): Promise<string> {
        const exists = await this.exists(data);
        const idSite = await UserService.findIdSite();
        const user = await UserService.findLoggedUser();

        if (exists) {
            throw new Error("Incident déjà enregistré!");
        }

        if (!idSite) {
            throw new Error("Aucun site associé!");
        }
        
        if (!user) {
            throw new Error("Aucun utilisateur trouvé!");
        }

        const incident: Incident = {
            uuid_nursery_incident: uuid.v4(),
            datetime_incident: data.datetime_incident,
            description: data.description,
            image: data.image,
            id_site: idSite,
            id_user: user.id_user,
            id_severity: data.id_severity,
            id_nursery_type_incident: data.id_nursery_type_incident
        };

        return await IncidentRepository.create(incident);
    }, 

    async findAll(): Promise<Incident[]> {
        return await IncidentRepository.getAll();
    }, 

    async findByUuid(uuid: string): Promise<Incident | null> {
        return await IncidentRepository.getByUuid(uuid);
    },

    async countUnsynced(): Promise<number> {
        return await IncidentRepository.countUnsynced();
    },
    
    async findAllUnsynced(): Promise<Incident[]> {
        return await IncidentRepository.getAllUnsynced();
    },
    
    async markSynced(uuids: string[]): Promise<void> {
        await IncidentRepository.markSynced(uuids);
    }
}