import { PersonJoinReuslt } from "../dto/person.dto";
import { Person } from "../entities/user.entity";

export const PersonMapper = {
    fromJoinResultToEntity(result: PersonJoinReuslt): Person {
        return {
            id_person: result.id_person,
            last_name: result.last_name,
            first_name: result.first_name,
            id_role: result.id_role,
            id_site: result.id_site,
            role: {
                id_role: result.id_role,
                name: result.role_name
            }
        };
    }
}