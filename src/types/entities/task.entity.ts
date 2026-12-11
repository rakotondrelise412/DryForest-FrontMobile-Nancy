export interface Task {
    id_task: number;
    name: string;
    input_type: string;
    isDeleted?: boolean;
}

export interface TaskExecution {
    uuid_task_execution: string;
    id_task: number;
    quantity: number | null;
    uuid_work_day: string;
    description: string | null;
    created_at?: string;
    updated_at?: string;
    is_synced?: number;
    task_name?: string;
    date_work_day?: string;
}
