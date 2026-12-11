import { UsersJoinResult } from "../dto/users.dto";
import { Users } from "../entities/user.entity";

export const UsersMapper = {
    fromJoinResultToEntity(result: UsersJoinResult): Users {
        return {
            id_user: result.id_user,
            username: result.username,
            password_hash: result.password_hash,
            salt: result.salt,
            token: result.token,
            expires_at: result.expires_at,
            id_person: result.id_person,
            is_logged_in: result.is_logged_in,
            person: {
                id_person: result.id_person,
                last_name: result.last_name,
                first_name: result.first_name,
                id_role: result.id_role,
                id_site: result.id_site,
                role: {
                    id_role: result.id_role,
                    name: result.role_name
                }
            }
        }
    }
}
