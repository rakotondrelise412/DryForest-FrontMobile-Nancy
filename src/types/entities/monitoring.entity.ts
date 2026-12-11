import { Plot } from "./plot.entity";
import { Species } from "./species.entity";

export interface Plotting {
    uuid_plotting: string;
    date_plotting: string;
    quantity: number;
    ranking: number;
    is_active?: number,
    created_at?: string;
    updated_at?: string;
    is_synced?: number;
    uuid_plot: string;
    id_species: number;
    plot?: Plot;
    species?: Species;
}

export interface Germination {
    uuid_germination: string;
    date_germination: string;
    quantity: number;
    is_end: number;
    created_at?: string;
    updated_at?: string;
    is_synced?: number;
    uuid_plotting: string;
    plotting?: Plotting;
}

export interface PlantDeath {
    uuid_plant_death: string;
    date_plant_death: string;
    quantity: number;
    created_at?: string;
    updated_at?: string;
    is_synced?: number;
    uuid_plotting: string;
    plotting?: Plotting;
}
