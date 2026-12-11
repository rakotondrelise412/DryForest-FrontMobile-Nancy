export interface CreatePlottingDTO {
    date_plotting: string;
    quantity: number;
    uuid_plot: string;
    id_species: number;
}

export interface PlottingJoinResultDTO {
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
    plot_uuid: string;
    name: string;
    width: number;
    length: number;
    id_site: number;
    species_id: number;
    mg_name: string | null;
    fr_name: string | null;
    en_name: string | null;
    scientific_name: string;
    density: number;
    id_species_type: number;
}

export interface ViewStatPlotting {
    uuid_plotting: string;
    quantity: number;
    total_germinated: number;
    total_dead: number;
    total_not_germinated: number;
    total_surviving: number;
}