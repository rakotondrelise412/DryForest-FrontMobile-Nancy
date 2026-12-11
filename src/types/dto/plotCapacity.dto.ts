export interface CreatePlotCapacityDTO {
    uuid_plot: string;
    id_pot: number;
    quantity: number;
}

export interface CapacityTotalDTO {
    total_plot: number;
    total_capacity: number;
}