import { SQLiteDatabase } from "expo-sqlite";
import { SeverityRepository } from "../db/repositories/severity.repository";
import { Severity } from "../types/entities/severity.entity";
import { openDB } from "../db";

export const SeverityService = {
    async findAll(): Promise<Severity[]> {
        return await SeverityRepository.getAll();
    },

    async findById(id: number): Promise<Severity | null> {
        return await SeverityRepository.getById(id);
    },

    async save(severity: Severity, db: SQLiteDatabase): Promise<void> {
        await SeverityRepository.save(severity, db);
    },
    
    async delete(id_severity: number, db: SQLiteDatabase): Promise<void> {
        await SeverityRepository.delete(id_severity, db);
    },
    
    async saveAll(severitys: Severity[]) {
        const db = await openDB();
    
        try {
            await db.withTransactionAsync(async () => {
                for(const severity of severitys) {
                    if (severity.isDeleted) {
                        await this.delete(severity.id_severity, db);
                    } 
                    else {
                        await this.save(severity, db);
                    }
                }
            });

            console.log(`severity: ${await this.findAll()}`);
        } catch (error) {
            console.error("Erreur durant la transaction de synchro", error);
            throw error;
        }
    }
}