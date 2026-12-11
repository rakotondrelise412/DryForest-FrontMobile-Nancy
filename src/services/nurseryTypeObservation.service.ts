import { SQLiteDatabase } from "expo-sqlite";
import { TypeObservationRepository } from "../db/repositories/nurseryTypeObservation.repository";
import { TypeObservation } from "../types/entities/nurseryObservation.entity";
import { openDB } from "../db";

export const TypeObservationService = {
    async findAll(): Promise<TypeObservation[]> {
        return await TypeObservationRepository.getAll();
    },

    async findById(id: number): Promise<TypeObservation | null> {
        return await TypeObservationRepository.getById(id);
    },

    async save(typeObservation: TypeObservation, db: SQLiteDatabase): Promise<void> {
        await TypeObservationRepository.save(typeObservation, db);
    },
    
    async delete(id_nursery_type_observation: number, db: SQLiteDatabase): Promise<void> {
        await TypeObservationRepository.delete(id_nursery_type_observation, db);
    },
    
    async saveAll(typeObservations: TypeObservation[]) {
        const db = await openDB();
    
        try {
            await db.withTransactionAsync(async () => {
                for(const typeObservation of typeObservations) {
                    if (typeObservation.isDeleted) {
                        await this.delete(typeObservation.id_nursery_type_observation, db);
                    } 
                    else {
                        await this.save(typeObservation, db);
                    }
                }
            });

            console.log(`type_observation: ${await this.findAll()}`);
        } catch (error) {
            console.error("Erreur durant la transaction de synchro", error);
            throw error;
        }
    }
}