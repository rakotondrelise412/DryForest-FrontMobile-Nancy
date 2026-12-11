import { SQLiteDatabase } from "expo-sqlite";
import { PotRepository } from "../db/repositories/pot.repository";
import { Pot } from "../types/entities/pot.entity";
import { openDB } from "../db";

export const PotService = {
    async findAll(): Promise<Pot[]> {
        return await PotRepository.getAll();
    },

    async findById(id: number): Promise<Pot | null> {
        return await PotRepository.getById(id);
    },

    async save(pot: Pot, db: SQLiteDatabase): Promise<void> {
        await PotRepository.save(pot, db);
    },
    
    async delete(id_pot: number, db: SQLiteDatabase): Promise<void> {
        await PotRepository.delete(id_pot, db);
    },
    
    async saveAll(pots: Pot[]) {
        const db = await openDB();
    
        try {
            await db.withTransactionAsync(async () => {
                for(const pot of pots) {
                    if (pot.isDeleted) {
                        await this.delete(pot.id_pot, db);
                    } 
                    else {
                        await this.save(pot, db);
                    }
                }
            });

            console.log(`pot: ${await this.findAll()}`);
        } catch (error) {
            console.error("Erreur durant la transaction de synchro", error);
            throw error;
        }
    }
}