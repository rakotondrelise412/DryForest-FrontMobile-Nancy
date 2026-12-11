import { API_BASE_URL } from "../config/api";
import { ConfigService } from "./config.service";
import { TypeIncidentService } from "./nurseryTypeIncident.service";
import { TypeObservationService } from "./nurseryTypeObservation.service";
import { PersonService } from "./person.service";
import { PotService } from "./pot.service";
import { SeverityService } from "./severity.service";
import { SpeciesService } from "./species.service";
import { SpeciesTypeService } from "./speciesType.service";
import { TaskService } from "./task.service";
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthService from '@/src/services/auth.service';
import { formatToLocalDateTime } from "../utils/datetime";
import { WorkDayService } from "./workDay.service";
import { PointingService } from "./pointing.service";
import { TaskExecutionService } from "./taskExecution.service";
import { StockService } from "./stock.service";
import { PlotService } from "./plot.service";
import { PlotCapacityService } from "./plotCapacity.service";
import { PlottingService } from "./plotting.service";
import { GerminationService } from "./germination.service";
import { PlantDeathService } from "./plantDeath.service";
import { IncidentService } from "./nurseryIncident.repository";
import { ObservationService } from "./nurseryObservation.service";

export type OnTableSyncProgress = (
    table: string, 
    count: number, 
    status: 'syncing' | 'success' | 'error'
) => void;

class SyncService {
    private baseURL = `${API_BASE_URL}`;

    public readonly tablesToPull = [
        'person', 'species_type', 'species', 'severity', 
        'task', 'pot', 'nursery_type_incident', 'nursery_type_observation'
    ];

    public readonly tablesToPush = [
        'work_day', 'pointing', 'task_execution', 'species_stock',
        'plot', 'plot_capacity', 'plotting', 'germination',
        'plant_death', 'nursery_incident', 'nursery_observation'
    ];

    async isFirst(): Promise<boolean> {
        const lastSync = await AsyncStorage.getItem('last_sync');
        return lastSync === null; 
    }
    
    async hasPendingPush(): Promise<boolean> {
        try {
            const counts = await Promise.all([
                WorkDayService.countUnsynced(),
                PointingService.countUnsynced(),
                TaskExecutionService.countUnsynced(),
                StockService.countUnsynced(),
                PlotService.countUnsynced(),
                PlotCapacityService.countUnsynced(),
                PlottingService.countUnsynced(),
                GerminationService.countUnsynced(),
                PlantDeathService.countUnsynced(),
                IncidentService.countUnsynced(),
                ObservationService.countUnsynced(),
            ]);
            
            return counts.some(count => count > 0);
        } catch {
            return false;
        }
    }
    
    async collectUnsyncedData(): Promise<Record<string, any[]>> {
        const [
            work_day, pointing, task_execution, species_stock,
            plot, plot_capacity, plotting, germination,
            plant_death, nursery_incident, nursery_observation
        ] = await Promise.all([
            WorkDayService.findAllUnsynced(),
            PointingService.findAllUnsynced(),
            TaskExecutionService.findAllUnsynced(),
            StockService.findAllUnsynced(),
            PlotService.findAllUnsynced(),
            PlotCapacityService.findAllUnsynced(),
            PlottingService.findAllUnsynced(),
            GerminationService.findAllUnsynced(),
            PlantDeathService.findAllUnsynced(),
            IncidentService.findAllUnsynced(),
            ObservationService.findAllUnsynced(),
        ]);
    
        return {
            work_day, pointing, task_execution, species_stock,
            plot, plot_capacity, plotting, germination,
            plant_death, nursery_incident, nursery_observation
        };
    }

    private async markAsSynced(tables: Record<string, any[]>): Promise<void> {
        await Promise.all([
            tables.work_day.length        > 0 && WorkDayService.markSynced(tables.work_day.map(r => r.uuid_work_day)),
            tables.pointing.length        > 0 && PointingService.markSynced(tables.pointing.map(r => r.uuid_pointing)),
            tables.task_execution.length  > 0 && TaskExecutionService.markSynced(tables.task_execution.map(r => r.uuid_task_execution)),
            tables.species_stock.length   > 0 && StockService.markSynced(tables.species_stock.map(r => r.uuid_species_stock)),
            tables.plot.length            > 0 && PlotService.markSynced(tables.plot.map(r => r.uuid_plot)),
            tables.plot_capacity.length   > 0 && PlotCapacityService.markSynced(tables.plot_capacity.map(r => r.uuid_plot_capacity)),
            tables.plotting.length        > 0 && PlottingService.markSynced(tables.plotting.map(r => r.uuid_plotting)),
            tables.germination.length     > 0 && GerminationService.markSynced(tables.germination.map(r => r.uuid_germination)),
            tables.plant_death.length     > 0 && PlantDeathService.markSynced(tables.plant_death.map(r => r.uuid_plant_death)),
            tables.nursery_incident.length > 0 && IncidentService.markSynced(tables.nursery_incident.map(r => r.uuid_nursery_incident)),
            tables.nursery_observation.length > 0 && ObservationService.markSynced(tables.nursery_observation.map(r => r.uuid_nursery_observation)),
        ]);
    }
    
    async syncPush(onTableSync?: OnTableSyncProgress): Promise<void> {
        const token = await AuthService.getToken();
        if (!token) throw new Error("Aucun jeton d'authentification trouvé.");
    
        const tables = await this.collectUnsyncedData();
    
        for (const tableName of this.tablesToPush) {
            const records = tables[tableName] ?? [];
            if (onTableSync) onTableSync(tableName, records.length, 'syncing');
        }
    
        // Envoi au serveur
        const response = await fetch(`${this.baseURL}/api/sync/push`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify({ tables }),
        });
    
        if (!response.ok) {
            for (const tableName of this.tablesToPush) {
                if (onTableSync) onTableSync(tableName, 0, 'error');
            }
            throw new Error(`Erreur serveur HTTP ${response.status}`);
        }
    
        const result = await response.json();
    
        for (const tableName of this.tablesToPush) {
            const records = tables[tableName] ?? [];
            const tableResult = result[tableName];
            const hasError = Array.isArray(tableResult) &&
                tableResult.some((r: any) => r.error);
    
            if (onTableSync) {
                onTableSync(tableName, records.length, hasError ? 'error' : 'success');
            }
        }
    
        await this.markAsSynced(tables);
    }

    async syncPull(onTableSync?: OnTableSyncProgress) {
        console.log('🔴 syncPull appelé', new Date().toISOString());
        console.trace();

        try {
            const lastSync = await AsyncStorage.getItem('last_sync');
            const lastSyncParam = lastSync ? lastSync : '';

            const config = await ConfigService.getStoredConfig();
            if (!config || !config.id_site) {
                throw new Error("Impossible de synchroniser : aucun site n'est configuré sur l'appareil.");
            }
            const id_site = config.id_site;

            const token = await AuthService.getToken();
            if (!token) {
                throw new Error("Impossible de synchroniser : aucun jeton d'authentification trouvé.");
            }

            const response = await fetch(`${this.baseURL}/api/sync/pull?id_site=${id_site}&last_sync=${lastSyncParam}`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                }
            });
            
            if (!response.ok) {
                if (response.status === 403) {
                    throw new Error("Accès refusé par le serveur (403). Session invalide ou droits insuffisants.");
                }
                throw new Error(`Erreur serveur HTTP ${response.status}`);
            }

            const data = await response.json();
            console.log("📦 Clés reçues du serveur Spring Boot :", Object.keys(data));

            for (const table of this.tablesToPull) {
                const entities = data[table];
                if (!entities) {
                    console.warn(`⚠️ La table "${table}" n'a pas été trouvée dans le JSON du serveur.`);
                    continue;
                }

                console.log(`📥 Données reçues pour la table [${table}] : ${entities.length} éléments.`);

                if (onTableSync) onTableSync(table, entities.length, 'syncing');
                
                try {
                    if (entities.length > 0) {
                        await this.saveToLocalDatabase(table, entities);
                    }

                    if (onTableSync) onTableSync(table, entities.length, 'success');
                } catch (dbError) {

                    if (onTableSync) onTableSync(table, entities.length, 'error');
                    throw dbError;
                }
            }

            const serverTime = formatToLocalDateTime(new Date()); 
            await AsyncStorage.setItem('last_sync', serverTime);

            return data;
        } catch (error) {
            console.error("Erreur de synchro Pull:", error);
            throw error;
        }
    }

    async saveToLocalDatabase(table: string, data: []) {
        switch (table) {
            case 'person':
                return await PersonService.saveAll(data);
            case 'species_type':
                return await SpeciesTypeService.saveAll(data);
            case 'species':
                return await SpeciesService.saveAll(data);
            case 'severity':
                return await SeverityService.saveAll(data);
            case 'task':
                return await TaskService.saveAll(data);
            case 'pot':
                return await PotService.saveAll(data);
            case 'nursery_type_incident':
                return await TypeIncidentService.saveAll(data);
            case 'nursery_type_observation':
                return await TypeObservationService.saveAll(data);
        }
    }

}

export default new SyncService();