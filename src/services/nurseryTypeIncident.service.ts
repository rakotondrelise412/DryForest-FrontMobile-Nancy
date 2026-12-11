import { SQLiteDatabase } from "expo-sqlite";
import { TypeIncidentRepository } from "../db/repositories/nurseryTypeIncident.repository";
import { TypeIncident } from "../types/entities/nurseryIncident.entity";
import { openDB } from "../db";

export const TypeIncidentService = {
    async findAll(): Promise<TypeIncident[]> {
        return await TypeIncidentRepository.getAll();
    },

    async findById(id: number): Promise<TypeIncident | null> {
        return await TypeIncidentRepository.getById(id);
    },

    async save(typeIncident: TypeIncident, db: SQLiteDatabase): Promise<void> {
        await TypeIncidentRepository.save(typeIncident, db);
    },
    
    async delete(id_nursery_type_incident: number, db: SQLiteDatabase): Promise<void> {
        await TypeIncidentRepository.delete(id_nursery_type_incident, db);
    },
    
    async saveAll(typeIncidents: TypeIncident[]) {
        const db = await openDB();
    
        try {
            await db.withTransactionAsync(async () => {
                for(const typeIncident of typeIncidents) {
                    if (typeIncident.isDeleted) {
                        await this.delete(typeIncident.id_nursery_type_incident, db);
                    } 
                    else {
                        await this.save(typeIncident, db);
                    }
                }
            });

            console.log(`type_incident: ${await this.findAll()}`);
        } catch (error) {
            console.error("Erreur durant la transaction de synchro", error);
            throw error;
        }
    }
}