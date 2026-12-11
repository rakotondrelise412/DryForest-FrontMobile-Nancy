import { useCallback, useState } from "react"
import { PointingService } from "../services/pointing.service";
import { formatToLocalTime } from "../utils/time";
import { WorkDayService } from "../services/workDay.service";
import { CreatePointingDTO, VJoinPointing } from "../types/dto/pointing.dto";
import { formatToLocalDate } from "../utils/date";
import { useDateTime } from "./dateTime.hook";

export const usePointing = () => {
    const {
        date: dateWorkDay,
        setDate: setDateWorkDay,
        time: timePointing,
        setTime: setTimePointing,
        ...datetime
    } = useDateTime();

    const [isEntry, setIsEntry] = useState<number | null>(null);
    const [idPerson, setIdPerson] = useState<number | null>(null);

    const [pointings, setPointings] = useState<VJoinPointing[]>([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const loadPointings = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const pointings = await PointingService.findAll();
            setPointings(pointings);
        } catch (error) {
            setError("Erreur lors de la chargement des pointages");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const createPointing = useCallback( async (): Promise<boolean> => {
        if (!dateWorkDay) {
            setError('Date obligatoire!');
            return false;
        }
        if (!timePointing) {
            setError('Heure obligatoire!');
            return false;
        }
        if (isEntry === null) {
            setError('Etat de pointage obligatoire!');
            return false;
        }
        if (!idPerson) {
            setError('Veuillez sélectionner une personne!');
            return false;
        }

        try {
            setSubmitting(true);
            setError(null);
            
            const uuidWorkDay = await WorkDayService.addWorkDay(formatToLocalDate(dateWorkDay));
            
            const pointing: CreatePointingDTO = {
                time_pointing: formatToLocalTime(timePointing),
                is_entry: isEntry,
                id_person: idPerson,
                uuid_work_day: uuidWorkDay
            };
            const uuid = await PointingService.addPointing(pointing);

            pointingInitialized();
            setSuccess(`Pointage enregistré avec succès!`);
            console.info(`uuid: ${uuid}, date: ${formatToLocalDate(dateWorkDay)}, time: ${formatToLocalTime(timePointing)}, is_entry: ${isEntry}, id_person: ${idPerson}, uuid_work_day: ${uuidWorkDay}`);
            return true;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Erreur lors de l'enregistrement du pointage!";
            setError(errorMessage);
            
            if (__DEV__) {
                console.error(error);
            }

            return false;
        } finally {
            setSubmitting(false);
        }
    }, [dateWorkDay, timePointing, isEntry, idPerson]);

    const handleIsEntry = useCallback( (newIsEntry: number) => {
        setIsEntry(newIsEntry);
        setError(null);
        setSuccess(null);
    }, []);

    const handleIdPerson = useCallback( (newIdPerson: number) => {
        setIdPerson(newIdPerson);
        setError(null);
        setSuccess(null);
    }, []);

    const pointingInitialized = useCallback( () => {
        setDateWorkDay(new Date());
        setTimePointing(new Date());
        setIsEntry(null);
        setIdPerson(null);
        setSubmitting(false);
        setError(null);
        setSuccess(null);
    }, []);

    return {
        dateWorkDay,
        timePointing,
        isEntry,
        idPerson,
        
        pointings,
        loading,
        submitting,
        error,
        success,

        loadPointings,
        createPointing,
        handleIsEntry,
        handleIdPerson,
        pointingInitialized,
        ...datetime,

        isFormValid: !!dateWorkDay && !!timePointing && isEntry !== null && !!idPerson
    }
}