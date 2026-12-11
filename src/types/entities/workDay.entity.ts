import { Site } from "./site.entity";

export interface WorkDay {
    uuid_work_day: string;
    date_work_day: string;
    created_at?: string;
    updated_at?: string;
    is_synced?: number;
    id_site: number;
    site?: Site;
}