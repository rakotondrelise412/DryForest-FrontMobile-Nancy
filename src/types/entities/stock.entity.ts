export interface SpeciesStock {
    uuid_species_stock: string;
    date_stock: string;
    quantity: number;
    is_in: number;
    created_at?: string;
    updated_at?: string;
    is_synced?: number;
    id_site: number;
    id_species: number;
}
