export interface TotalSpeciesTypeDTO {
    id_species_type: number,
    name: string,
    count_total: number,
    quantity_total: number
}

export interface StatSpeciesDTO {
    id_species: number,
    mg_name: string,
    fr_name: string,
    en_name: string,
    scientific_name: string,
    qty_plotting: number,
    qty_germ: number,
    qty_not_germ: number,
    germ_rate: number,
    qty_growing: number,
    qty_dead: number,
    survival_rate: number
}

export interface TotalStatSpeciesDTO {
    plottings: number;
    germs: number;
    not_germs: number;
    germ_rate: number;
    growings: number;
    deads: number;
    survival_rate: number;    
}