export interface Role {
    id_role: number;
    name: string;
}

export interface Person {
    id_person: number;
    last_name: string;
    first_name: string;
    id_role: number;
    id_site?: number;
    role?: Role;
    isDeleted?: boolean;
}

export interface Users {
    id_user: number;
    username: string;
    password_hash: string;
    salt: string;
    token: string;
    expires_at: string;
    id_person: number;
    is_logged_in: number;
    person?: Person;
}
