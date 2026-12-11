export interface CreateTaskExecutionDTO {
    id_task: number;
    quantity: number | null;
    description: string | null;
}

export interface AllTasksDTO {
    referenced_uuid: string | null;
    date_work_day: string;
    task_name: string;
    quantity: number;
    description: string | null;
}