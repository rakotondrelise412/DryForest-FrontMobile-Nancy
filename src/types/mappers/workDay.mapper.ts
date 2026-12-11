import { WorkDayJoinResultDTO } from "../dto/workDay.dto";
import { WorkDay } from "../entities/workDay.entity";

export const WorkDayMapper = {
    fromJoinResultToEntity(result: WorkDayJoinResultDTO): WorkDay {
        return {
            uuid_work_day: result.uuid_work_day,
            date_work_day: result.date_work_day,
            created_at: result.created_at,
            updated_at: result.updated_at,
            is_synced: result.is_synced,
            id_site: result.id_site,
            site: {
                id_site: result.site_id,
                name: result.name_site
            }
        };
    }
}