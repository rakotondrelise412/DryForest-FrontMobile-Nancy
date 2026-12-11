export interface Plot {
    uuid_plot: string;
    name: string;
    width: number;
    length: number;
    created_at?: string;
    updated_at?: string;
    is_synced?: number;
    id_site: number;
}

export interface PlotCapacity {
    uuid_plot_capacity: string;
    quantity: number;
    is_active?: number;
    created_at?: string;
    updated_at?: string;
    is_synced?: number;
    id_pot: number;
    uuid_plot: string;
}
