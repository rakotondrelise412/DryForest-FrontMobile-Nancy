import { Site } from "@/src/types/entities/site.entity";
import { openDB } from ".."

export const SiteRepository = {
    async getAll(): Promise<Site[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM site`);
    },

    async getById(id: number): Promise<Site | null> {
        const db = await openDB();
        
        return await db.getFirstAsync<Site>(`SELECT * FROM site WHERE id_site = ?`, [id]);
    },

    async create(data: Site): Promise<void> {
        const db = await openDB();
        await db.runAsync(
            `INSERT OR REPLACE INTO site (id_site, name) 
             VALUES (?, ?)`,
            [data.id_site, data.name]
        );
    }
}