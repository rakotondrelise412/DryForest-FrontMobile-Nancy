export interface LoginRequest {
    username: string;
    password: string;
}

export interface LoginResponse {
    id_user: number;
    username: string;
    token: string;
    expires_at: string;
    id_person: number;
    role: string;
    site?: string;

    first_name: string; 
    last_name: string;
    id_role: number;
    id_site?: number; 
}
