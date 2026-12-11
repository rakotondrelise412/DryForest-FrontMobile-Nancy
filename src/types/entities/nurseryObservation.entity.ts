export interface TypeObservation {
    id_nursery_type_observation: number;
    name: string;
    isDeleted?: boolean;
}

export interface Observation { 
    uuid_nursery_observation: string;
    datetime_observation: string;
    description: string;
    image: string | null;
    created_at?: string;
    updated_at?: string;
    is_synced?: number;
    id_site: number;
    id_user: number;
    id_nursery_type_observation: number;
    type_name?: string;
}
