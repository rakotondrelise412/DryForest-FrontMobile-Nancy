import { SQLiteDatabase } from "expo-sqlite";
import { SpeciesRepository } from "../db/repositories/species.repository";
import { StatSpeciesDTO, TotalStatSpeciesDTO } from "../types/dto/species.dto";
import { Species } from "../types/entities/species.entity";
import { openDB } from "../db";

export const SpeciesService = {
    async findAll(): Promise<Species[]> {
        return await SpeciesRepository.getAll();
    },

    async findById(id: number): Promise<Species | null> {
        return await SpeciesRepository.getById(id);
    },

    async findAllWithStock(): Promise<Species[]> {
        return await SpeciesRepository.getAllWithStock();
    },

    async findWithStockById(id: number): Promise<Species | null> {
        return await SpeciesRepository.getWithStockById(id);
    },

    async findStat(): Promise<StatSpeciesDTO[]> {
        return await SpeciesRepository.getStat();
    },

    calculTotalStat(stats: StatSpeciesDTO[]): TotalStatSpeciesDTO | null {
        if (stats.length === 0) {
            return null;
        }

        let plottings = 0;
        let germs = 0;
        let not_germs = 0;
        let growings = 0;
        let deads = 0;

        for (const stat of stats) {
            plottings += stat.qty_plotting;
            germs += stat.qty_germ;
            not_germs += stat.qty_not_germ;
            growings += stat.qty_growing;
            deads += stat.qty_dead;
        }

        const germ_rate = plottings > 0 ? Number(((germs / plottings) * 100).toFixed(2)) : 0;
        const survival_rate = germs > 0 ? Number(((growings / germs) * 100).toFixed(2)) : 0;

        return {
            plottings,
            germs,
            not_germs,
            growings,
            deads,
            germ_rate,
            survival_rate
        };
    },

    async save(species: Species, db: SQLiteDatabase): Promise<void> {
        await SpeciesRepository.save(species, db);
    },
    
    async delete(id_species: number, db: SQLiteDatabase): Promise<void> {
        await SpeciesRepository.delete(id_species, db);
    },
    
    async saveAll(species_list: Species[]) {
        const db = await openDB();
    
        try {
            await db.withTransactionAsync(async () => {
                for(const species of species_list) {
                    if (species.isDeleted) {
                        await this.delete(species.id_species, db);
                    } 
                    else {
                        await this.save(species, db);
                    }
                }
            });

            console.log(`species: ${await this.findAll()}`);
        } catch (error) {
            console.error("Erreur durant la transaction de synchro", error);
            throw error;
        }
    }
}