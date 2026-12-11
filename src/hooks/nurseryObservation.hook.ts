import { useCallback, useState } from "react"
import { CreateObservationDTO } from "../types/dto/nurseryObservation.dto";
import { formatToLocalDateTime } from "../utils/datetime";
import { ObservationService } from "../services/nurseryObservation.service";
import { useDateTime } from "./dateTime.hook";
import { Observation } from "../types/entities/nurseryObservation.entity";
import { useImagePicker } from "./image.hook";

export const useObservation = () => {
    const {
        dateTime,
        setDateTime,
        ...datetime
    } = useDateTime();
    const {
        getImageFileName: image,
        resetImage,
        ...imagePicker
    } = useImagePicker();
    const [description, setDescription] = useState<string | null>(null);
    const [idType,setIdType] = useState<number | null>(null);

    const [observations, setObservations] = useState<Observation[]>([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    
    const loadObservations = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);
    
            const observations = await ObservationService.findAll();
            setObservations(observations);
        } catch (error) {
            setError('Erreur lors de la chargement des observations');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const createObservation = useCallback( async (): Promise<boolean> => {
        if (!dateTime) {
            setError('Date obligatoire');
            return false;
        }
        if (!description) {
            setError('Veuillez ajouter une description de votre observation!');
            return false;
        }
        if (!idType) {
            setError("Veuillez sélectionner le type d'observation correspoondant!");
            return false
        }

        try {
            setSubmitting(true);
            setError(null);

            const observation: CreateObservationDTO = {
                datetime_observation: formatToLocalDateTime(dateTime),
                description: description,
                image: image(),
                id_nursery_type_observation: idType
            };

            const uuid = await ObservationService.addObservation(observation);
            console.info(`uuid: ${uuid}, datetime: ${dateTime}, description: ${description}, image: ${image()}, id_type: ${idType}`);

            observationInitialized();
            setSuccess(`Observation enregistré avec succès!`);
            return true;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Erreur lors de l'enregistrement de l'observation!";
            setError(errorMessage);

            if (__DEV__) {
                console.error(error);
            }

            return false;
        } finally {
            setSubmitting(false);
        }
    }, [dateTime, description, image, idType]);

    const handleDescription = useCallback( (newDescription: string) => {
        setDescription(newDescription);
        setError(null);
        setSuccess(null);
    }, []);

    const handleIdType = useCallback( (newIdType: number) => {
        setIdType(newIdType);
        setError(null);
        setSuccess(null);
    }, []);

    const observationInitialized = useCallback( () => {
        setDateTime(new Date());
        setDescription(null);
        resetImage();
        setIdType(null);
        setSubmitting(false);
        setError(null);
        setSuccess(null);
    }, []);

    return {
        dateTime,
        description,
        idType,

        observations,
        loading,
        submitting,
        error,
        success,

        loadObservations,
        createObservation,
        handleDescription,
        handleIdType,
        observationInitialized,
        ...datetime,
        ...imagePicker,

        isFormValid: !!dateTime && !!description && !!idType
    };
}