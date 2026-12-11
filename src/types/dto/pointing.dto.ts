import { Pointing } from "../entities/pointing.entity";

export interface CreatePointingDTO {
    time_pointing: string;
    is_entry: number;
    id_person: number;
    uuid_work_day: string;
}

export interface VJoinPointing extends Pointing {
    date_work_day: string;
    last_name: string;
    first_name: string;
}
