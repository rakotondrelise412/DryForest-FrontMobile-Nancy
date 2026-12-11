import { Species } from "@/src/types/entities/species.entity";
import { openDB } from "..";
import { StatSpeciesDTO } from "@/src/types/dto/species.dto";
import { SQLiteDatabase } from "expo-sqlite";

export const SpeciesRepository = {
    async getAll(): Promise<Species[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM species`);
    },

    async getById(id: number): Promise<Species | null> {
        const db = await openDB();

        return await db.getFirstAsync<Species>(`SELECT * FROM species WHERE id_species = ?`, [id]);
    },

    async getAllWithStock(): Promise<Species[]> {
        const db = await openDB();

        return await db.getAllAsync<Species>(`SELECT * FROM v_species_stock`);
    },

    async getWithStockById(id: number): Promise<Species | null> {
        const db = await openDB();

        return await db.getFirstAsync<Species>(`SELECT * FROM v_species_stock WHERE id_species = ?`, [id]);
    },

    async getStat(): Promise<StatSpeciesDTO[]> {
        const db = await openDB();

        return await db.getAllAsync<StatSpeciesDTO>(`SELECT * FROM v_stat_species`);
    },

    async save(data: Species, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `INSERT OR REPLACE INTO species (id_species, mg_name, fr_name, en_name, scientific_name, density, id_species_type) 
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [data.id_species, data.mg_name, data.fr_name, data.en_name, data.scientific_name, data.density, data.id_species_type]
        );
    },

    async delete(id: number, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `DELETE FROM species WHERE id_species = ?`, [id]
        );
    }
}