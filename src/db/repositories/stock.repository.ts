import { SpeciesStock } from "@/src/types/entities/stock.entity";
import { openDB } from "..";
import { CreateSpeciesStockDTO } from "@/src/types/dto/stock.dto";

export const StockRepository = {
    async create(data: SpeciesStock): Promise<string> {
        const db = await openDB();

        await db.runAsync(
            `INSERT INTO species_stock(uuid_species_stock, date_stock, quantity, is_in, id_site, id_species)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [data.uuid_species_stock, data.date_stock, data.quantity, data.is_in, data.id_site, data.id_species]
        );

        return data.uuid_species_stock;
    },

    async exists(data: CreateSpeciesStockDTO): Promise<boolean> {
        const db = await openDB();

        const result = await db.getFirstAsync<{count: number}>(
            `SELECT COUNT(*) AS count FROM species_stock WHERE date_stock = ? AND is_in = ? AND id_species = ?`,
            [data.date_stock, data.is_in, data.id_species]
        );

        return !!result && result.count > 0;
    },
    
    async countUnsynced(): Promise<number> {
        const db = await openDB();
        const result = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM species_stock WHERE is_synced = 0'
        );

        return result?.count ?? 0;
    },

    async getAllUnsynced(): Promise<SpeciesStock[]> {
        const db = await openDB();
        return await db.getAllAsync('SELECT * FROM species_stock WHERE is_synced = 0');
    },

    async markSynced(uuids: string[]): Promise<void> {
        const db = await openDB();
        const placeholders = uuids.map(() => '?').join(',');
        
        await db.runAsync(
            `UPDATE species_stock SET is_synced = 1 WHERE uuid_species_stock IN (${placeholders})`,
            uuids
        );
    }
}