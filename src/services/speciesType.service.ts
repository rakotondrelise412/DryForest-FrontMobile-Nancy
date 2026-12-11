import { SQLiteDatabase } from "expo-sqlite";
import { openDB } from "../db";
import { SpeciesTypeRepository } from "../db/repositories/speciesType.repository";
import { TotalSpeciesTypeDTO } from "../types/dto/species.dto";
import { SpeciesType } from "../types/entities/species.entity";

export const SpeciesTypeService = {
    async findAll(): Promise<SpeciesType[]> {
        return await SpeciesTypeRepository.getAll();
    },

    async findById(id: number): Promise<SpeciesType | null> {
        return await SpeciesTypeRepository.getById(id);
    },

    async findAllTotal(): Promise<TotalSpeciesTypeDTO[]> {
        return await SpeciesTypeRepository.getAllTotal();
    },

    async save(speciesType: SpeciesType, db: SQLiteDatabase): Promise<void> {
        await SpeciesTypeRepository.save(speciesType, db);
    },

    async delete(id_species_type: number, db: SQLiteDatabase): Promise<void> {
        await SpeciesTypeRepository.delete(id_species_type, db);
    },

    async saveAll(speciesTypes: SpeciesType[]) {
        const db = await openDB();
    
        try {
            await db.withTransactionAsync(async () => {
                for(const speciesType of speciesTypes) {
                    if (speciesType.isDeleted) {
                        await this.delete(speciesType.id_species_type, db);
                    } 
                    else {
                        await this.save(speciesType, db);
                    }
                }
            });

            console.log(`type_species: ${await this.findAll()}`);
        } catch (error) {
            console.error("Erreur durant la transaction de synchro", error);
            throw error;
        }
    }
}