import uuid from 'react-native-uuid';
import { CreateSpeciesStockDTO } from "../types/dto/stock.dto";
import { UserService } from "./users.service";
import { SpeciesStock } from "../types/entities/stock.entity";
import { StockRepository } from "../db/repositories/stock.repository";
import { SpeciesService } from "./species.service";

export const StockService = {
    async exists(data: CreateSpeciesStockDTO): Promise<boolean> {
        return await StockRepository.exists(data);
    },

    async addStock(data: CreateSpeciesStockDTO): Promise<string> {
        const idSite = await UserService.findIdSite();
        const exists = await this.exists(data);
        const species = await SpeciesService.findById(data.id_species);
        const species_name = species ? species.mg_name : "cette espèce";

        if (data.is_in === 1 && exists) {
            throw new Error(`Opération déjà enregistré pour ${species_name} à cette date!`);
        }

        if (!idSite) {
            throw new Error("Aucun site associé!");
        }

        const stock: SpeciesStock = {
            uuid_species_stock: uuid.v4(),
            date_stock: data.date_stock,
            quantity: data.quantity,
            is_in: data.is_in,
            id_site: idSite,
            id_species: data.id_species
        }

        return await StockRepository.create(stock);
    },

    async isQtyAvailable(id: number, qtySpecies: number): Promise<boolean> {
        const species = await SpeciesService.findWithStockById(id);

        if (species && species.stock_quantity) {
            if (qtySpecies <= species.stock_quantity) {
                return true;
            }
        }

        return false;
    },

    async countUnsynced(): Promise<number> {
        return await StockRepository.countUnsynced();
    },
    
    async findAllUnsynced(): Promise<SpeciesStock[]> {
        return await StockRepository.getAllUnsynced();
    },
    
    async markSynced(uuids: string[]): Promise<void> {
        await StockRepository.markSynced(uuids);
    }
}