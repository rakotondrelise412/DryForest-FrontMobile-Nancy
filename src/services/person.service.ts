import { SQLiteDatabase } from "expo-sqlite";
import { openDB } from "../db";
import { PersonRepository } from "../db/repositories/person.repository";
import { Person } from "../types/entities/user.entity";

export const PersonService = {
    async findAll(): Promise<Person[]> {
        const persons = await PersonRepository.getAll();

        return persons;
    },

    async findById(id: number): Promise<Person | null> {
        return await PersonRepository.getById(id);
    },
    
    async save(person: Person, db?: SQLiteDatabase): Promise<void> {
        await PersonRepository.save(person, db);
    },

    async delete(id_person: number, db: SQLiteDatabase): Promise<void> {
        await PersonRepository.delete(id_person, db);
    },

    async saveAll(persons: Person[]) {
        const db = await openDB();

        try {
            await db.withTransactionAsync(async () => {
                for(const person of persons) {
                    if (person.isDeleted) {
                        await this.delete(person.id_person, db);
                    } 
                    else {
                        await this.save(person, db);
                    }
                }
            });

            console.log(`person: ${await this.findAll()}`);
        } catch (error) {
            console.error("Erreur durant la transaction de synchro", error);
            throw error;
        }
    }
}