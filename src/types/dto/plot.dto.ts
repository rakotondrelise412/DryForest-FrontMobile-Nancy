import { Plot } from "../entities/plot.entity";

export interface CreatePlotDTO {
    name: string;
    width: number;
    length: number;
};

export interface ViewPlotCapacity extends Plot {
    capacity: number,
    used_capacity: number,
    free_capacity: number
};