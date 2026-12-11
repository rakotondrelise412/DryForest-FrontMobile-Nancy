import { Incident } from "@/src/types/entities/nurseryIncident.entity";
import { openDB } from "..";
import { CreateIncidentDTO } from "@/src/types/dto/nurseryIncident.dto";

export const IncidentRepository = {
    async create(data: Incident): Promise<string> {
        const db = await openDB();

        await db.runAsync(
            `INSERT INTO nursery_incident(uuid_nursery_incident, datetime_incident, description, image, 
             id_site, id_user, id_severity, id_nursery_type_incident) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                data.uuid_nursery_incident, data.datetime_incident, data.description, data.image,
                data.id_site, data.id_user, data.id_severity, data.id_nursery_type_incident
            ]
        );

        return data.uuid_nursery_incident;
    },

    async getAll(): Promise<Incident[]> {
        const db = await openDB();

        return await db.getAllAsync(`SELECT * FROM v_join_incident`);
    },

    async getByUuid(uuid: string): Promise<Incident | null> {
        const db = await openDB();

        return await db.getFirstAsync<Incident>(
            `SELECT * FROM v_join_incident WHERE uuid_nursery_incident = ?`, [uuid]
        );
    },

    async exists(data: CreateIncidentDTO): Promise<boolean> {
        const db = await openDB();

        const result = await db.getFirstAsync<{count: number}>(
            `SELECT COUNT(*) AS count FROM nursery_incident WHERE datetime_incident = ? AND id_nursery_type_incident = ?`,
            [data.datetime_incident, data.id_nursery_type_incident]
        );

        return !!result && result.count > 0;
    },
    
    async countUnsynced(): Promise<number> {
        const db = await openDB();
        const result = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM nursery_incident WHERE is_synced = 0'
        );

        return result?.count ?? 0;
    },

    async getAllUnsynced(): Promise<Incident[]> {
        const db = await openDB();
        return await db.getAllAsync('SELECT * FROM nursery_incident WHERE is_synced = 0');
    },

    async markSynced(uuids: string[]): Promise<void> {
        const db = await openDB();
        const placeholders = uuids.map(() => '?').join(',');
        
        await db.runAsync(
            `UPDATE nursery_incident SET is_synced = 1 WHERE uuid_nursery_incident IN (${placeholders})`,
            uuids
        );
    }
}