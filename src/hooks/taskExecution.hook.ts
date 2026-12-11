import { useCallback, useState } from "react"
import { AllTasksDTO, CreateTaskExecutionDTO } from "../types/dto/taskExecution.dto";
import { WorkDayService } from "../services/workDay.service";
import { formatToLocalDate } from "../utils/date";
import { TaskExecutionService } from "../services/taskExecution.service";
import { useDateTime } from "./dateTime.hook";
import { TaskService } from "../services/task.service";
import { TaskExecution } from "../types/entities/task.entity";

export const useTaskExecution = () => {
    const {
        date: dateWorkDay,
        setDate: setDateWorkDay,
        ...datetime
    } = useDateTime();
    const [values, setValues] = useState<Record<number, any>>({});
    const [descriptions, setDescriptions] = useState<Record<number, string>>({});
    const [descriCompleted, setDescriCompleted] = useState(true);
    const [errorDescri, setErrorDescri] = useState<string | null>(null);
    const [otherTasksId, setOtherTasksId] = useState<number[]>([]);

    const [taskExecutions, setTaskExecutions] = useState<AllTasksDTO[]>([]);
    const [taskExecutionsOther, setTaskExecutionsOther] = useState<TaskExecution[]>([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const loadTaskExecutions = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const taskExecutions = await TaskExecutionService.findAll();
            setTaskExecutions(taskExecutions);
        } catch (error) {
            setError("Erreur lors de la chargement des tâches effectués");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const loadTaskExecutionsOther = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const taskExecutions = await TaskExecutionService.findAllOther();
            setTaskExecutionsOther(taskExecutions);
        } catch (error) {
            setError("Erreur lors de la chargement des tâches effectués");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const createTaskExecution = useCallback( async (): Promise<boolean> => {
        if (!dateWorkDay) {
            setError('Date obligatoire!');
            return false;
        }
        if (Object.keys(values).length === 0 && Object.keys(descriptions).length === 0) {
            setError('Aucune tâche sélectionnée!');
            return false;
        }
        try {
            setSubmitting(true);
            setError(null);

            const entries = Object.entries(values).filter(([idTask, value]) => {
                const taskId = Number(idTask);
                if (taskId < 0) {
                    const description = descriptions[taskId];
                    return description && description.trim().length > 0;
                }

                return value === true || (typeof value === "number" && value > 0);
            });

            if (entries.length === 0) {
                setError('Aucune tâche valide sélectionnée!');
                return false;
            }

            const uuid = await WorkDayService.addWorkDay(formatToLocalDate(dateWorkDay));

            const otherTask = await TaskService.findOtherTask();
            const createTaskExecutions: CreateTaskExecutionDTO[] = [];

            for (const [idTask, value] of entries) {
                let taskId = Number(idTask);
                let description = null;

                if (taskId < 0) {
                    if (otherTask) {
                        description = descriptions[taskId];
                        taskId = otherTask.id_task;
                    } 
                }

                const create: CreateTaskExecutionDTO = {
                    id_task: taskId,
                    quantity: typeof value === "number" ? value : null,
                    description: description
                };
                createTaskExecutions.push(create);
                console.info(`uuid_work_day: ${uuid}, id_task: ${taskId}, description: ${description}, quantity: ${create.quantity}`);
            }
            await TaskExecutionService.addTaskExecutions(createTaskExecutions, uuid);

            taskExecutionInitialized();
            setSuccess(`Tâches effectuées enregistrées avec succès!`);
            return true;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Erreur lors de l'enregistrement des tâches effectuées!";
            setError(errorMessage);

            if(__DEV__) {
                console.error(error);
            }
            return false;
        } finally {
            setSubmitting(false);
        }
    }, [dateWorkDay, values, descriptions]); 

    const addOtherTask = () => {
        if (descriCompleted) {
            const tempId = -Date.now();
            setOtherTasksId(prev => [...prev, tempId]);
        }
    };

    const handleTaskValueChange = useCallback((taskId: number, value: any) => {
        setDescriCompleted(true);
        setErrorDescri(null);

        if (taskId < 0) {
            if (!descriptions[taskId].trim()) {
                setDescriCompleted(false);
                setErrorDescri("Veuillez remplir la description vide!!");
            }
            else if (descriptions[taskId].trim() && values[taskId] <= 0) {
                value = true;
            }
        }

        setValues(prevValues => ({
            ...prevValues,
            [taskId]: value
        }));
        setError(null);
        setSuccess(null);
    }, [descriptions, values]);

    const handleTaskDescriChange = useCallback((taskId: number, value: string) => {
        setDescriCompleted(true);
        setErrorDescri(null);

        if (!(value.trim())) {
            setDescriCompleted(false);
            setErrorDescri("Veuillez remplir la description vide!!");
        }

        setDescriptions(prevDescri => ({
            ...prevDescri,
            [taskId]: value
        }));

        if (!values[taskId]) {
            setValues(prevValues => ({
                ...prevValues,
                [taskId]: true
            }));
        }

        setError(null);
        setSuccess(null);
    }, [values]);

    const taskExecutionInitialized = useCallback( () => {
        setDateWorkDay(new Date());
        setValues({});
        setDescriptions({});
        setDescriCompleted(true);
        setOtherTasksId([]);
        setSubmitting(false);
        setErrorDescri(null);
        setError(null);
        setSuccess(null);
    }, []);

    return {
        dateWorkDay,
        setDateWorkDay,
        descriptions,
        values,
        taskExecutions,
        taskExecutionsOther,
        loading,
        submitting,
        error,
        success,
        descriCompleted,
        errorDescri,
        otherTasksId,
        addOtherTask,
        loadTaskExecutions,
        loadTaskExecutionsOther,
        createTaskExecution,
        handleTaskDescriChange,
        handleTaskValueChange,
        taskExecutionInitialized,
        ...datetime,

        isFormValid: !!dateWorkDay && (Object.keys(values).length > 0 || Object.keys(descriptions).length > 0) && descriCompleted
    }
}