export interface CreateIncidentDTO {
    datetime_incident: string,
    description: string,
    image: string | null,
    id_severity: number,
    id_nursery_type_incident: number
}