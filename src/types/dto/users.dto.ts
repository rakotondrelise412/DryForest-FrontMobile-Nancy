export interface UsersJoinResult {
    id_user: number;
    username: string;
    password_hash: string;
    salt: string;
    token: string;
    expires_at: string;
    id_person: number;
    is_logged_in: number;
    last_name: string;
    first_name: string;
    id_role: number;
    id_site?: number;
    role_name: string;
}