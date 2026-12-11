import { PlottingJoinResultDTO } from "../dto/plotting.dto";
import { Plotting } from "../entities/monitoring.entity";

export const PlottingMapper = {
    formJoinResultToEntity(result: PlottingJoinResultDTO): Plotting {
        return {
            uuid_plotting: result.uuid_plotting,
            date_plotting: result.date_plotting,
            quantity: result.quantity,
            ranking: result.ranking,
            is_active: result.is_active,
            created_at: result.created_at,
            updated_at: result.updated_at,
            is_synced: result.is_synced,
            uuid_plot: result.uuid_plot,
            id_species: result.id_species,
            plot: {
                uuid_plot: result.uuid_plot,
                name: result.name,
                width: result.width,
                length: result.length,
                id_site: result.id_site
            },
            species: {
                id_species: result.species_id,
                mg_name: result.mg_name,
                fr_name: result.fr_name,
                en_name: result.en_name,
                scientific_name: result.scientific_name,
                density: result.density,
                id_species_type: result.id_species_type
            }
        };
    }
}