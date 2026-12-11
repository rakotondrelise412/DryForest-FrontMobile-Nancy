export interface TypeIncident {
    id_nursery_type_incident: number;
    name: string;
    isDeleted?: boolean;
}

export interface Incident {
    uuid_nursery_incident: string;
    datetime_incident: string;
    description: string;
    image: string | null;
    created_at?: string;
    updated_at?: string;
    is_synced?: number;
    id_site: number;
    id_user: number;
    id_severity: number;
    severity_name?: string;
    id_nursery_type_incident: number;
    type_name?: string;
}
