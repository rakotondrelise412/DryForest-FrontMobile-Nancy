import { Person } from "@/src/types/entities/user.entity";
import { openDB } from "..";
import { PersonJoinReuslt } from "@/src/types/dto/person.dto";
import { PersonMapper } from "@/src/types/mappers/person.mapper";
import { SQLiteDatabase } from "expo-sqlite";

export const PersonRepository = {
    async getAll(): Promise<Person[]> {
        const db = await openDB();

        const results =  await db.getAllAsync<PersonJoinReuslt>(`SELECT * FROM v_join_person`);

        return results.map(PersonMapper.fromJoinResultToEntity);
    },

    async getById(id: number): Promise<Person | null> {
        const db = await openDB();
        
        const result = await db.getFirstAsync<PersonJoinReuslt>(`SELECT * FROM v_join_person WHERE id_person = ?`, [id]);

        if (!result) return null;

        return PersonMapper.fromJoinResultToEntity(result);
    },
    
    async save(data: Person, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `INSERT OR REPLACE INTO person (id_person, first_name, last_name, id_role, id_site) 
             VALUES (?, ?, ?, ?, ?)`,
            [data.id_person, data.first_name, data.last_name, data.id_role, data.id_site ?? null]
        );
    },
    
    async delete(id: number, database?: SQLiteDatabase): Promise<void> {
        const db = database ?? await openDB();
        await db.runAsync(
            `DELETE FROM person WHERE id_person = ?`, [id]
        );
    }
}