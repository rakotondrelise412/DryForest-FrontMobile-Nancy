import { TotalSpeciesTypeDTO } from '@/src/types/dto/species.dto';
import { SpeciesType } from '@/src/types/entities/species.entity';
import { openDB } from '..';
import { SQLiteDatabase } from 'expo-sqlite';

export const SpeciesTypeRepository = {
  async getAll(): Promise<SpeciesType[]> {
    const db = await openDB();

    return await db.getAllAsync(`SELECT * FROM species_type`);
  },

  async getById(id: number): Promise<SpeciesType | null> {
    const db = await openDB();

    return await db.getFirstAsync<SpeciesType>(`SELECT * FROM species_type WHERE id_species_type = ?`, [id]);
  },

  async getAllTotal(): Promise<TotalSpeciesTypeDTO[]> {
    const db = await openDB();

    return await db.getAllAsync(`SELECT * FROM v_total_species_type`);
  },

  async save(data: SpeciesType, database?: SQLiteDatabase): Promise<void> {
      const db = database ?? await openDB();
      await db.runAsync(
          `INSERT OR REPLACE INTO species_type (id_species_type, name) VALUES (?, ?)`,
          [data.id_species_type, data.name]
      );
  },
  
  async delete(id: number, database?: SQLiteDatabase): Promise<void> {
      const db = database ?? await openDB();
      await db.runAsync(
          `DELETE FROM species_type WHERE id_species_type = ?`, [id]
      );
  }
};
