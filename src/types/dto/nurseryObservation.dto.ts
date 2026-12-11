export interface CreateObservationDTO {
    datetime_observation: string,
    description: string,
    image: string | null,
    id_nursery_type_observation: number
}