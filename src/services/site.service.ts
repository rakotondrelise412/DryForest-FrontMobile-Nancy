import { SiteRepository } from "../db/repositories/site.repository";
import { Site } from "../types/entities/site.entity";

export const SiteService = {
    async findAll(): Promise<Site[]> {
        return await SiteRepository.getAll();
    },

    async findById(id: number): Promise<Site | null> {
        const site = await SiteRepository.getById(id);

        if (!site) {
            throw new Error("Site introuvable!");
        }

        return site;
    },

    async addSite(site: Site): Promise<void> {
        await SiteRepository.create(site);
    }
}