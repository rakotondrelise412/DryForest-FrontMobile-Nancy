import { useCallback, useState } from "react";
import { TaskService } from "../services/task.service";
import { Task } from "../types/entities/task.entity";

export const useTask = () => {
    const [otherTask, setOtherTask] = useState<Task | null>(null);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadTaskOther = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const task = await TaskService.findOtherTask();
            setOtherTask(task);
        } catch (error) {
            setError('Erreur lors du chargement de la tâche');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const loadTasks = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const tasks = await TaskService.findAll();
            setTasks(tasks);
        } catch (error) {
            setError('Erreur lors du chargement des tâches');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        otherTask,
        tasks,
        loading,
        error,

        loadTaskOther,
        loadTasks
    };
}