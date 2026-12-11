import { useCallback, useState } from "react";
import { CreateIncidentDTO } from "../types/dto/nurseryIncident.dto";
import { formatToLocalDateTime } from "../utils/datetime";
import { IncidentService } from "../services/nurseryIncident.repository";
import { useDateTime } from "./dateTime.hook";
import { useImagePicker } from "./image.hook";
import { Incident } from "../types/entities/nurseryIncident.entity";

export const useIncident = () => {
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
    const [idSeverity,setIdSeverity] = useState<number | null>(null);
    const [idType,setIdType] = useState<number | null>(null);

    const [incidents, setIncidents] = useState<Incident[]>([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const loadIncidents = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const incidents = await IncidentService.findAll();
            setIncidents(incidents);
        } catch (error) {
            setError('Erreur lors de la chargement des incidents');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const createIncident = useCallback( async (): Promise<boolean> => {
        if (!dateTime) {
            setError('Date obligatoire');
            return false;
        }
        if (!description) {
            setError('Veuillez ajouter une description de votre incident!');
            return false;
        }
        if (!idSeverity) {
            setError("Veulliez indiquer le niveau de gravité de l'incident");
            return false;
        }
        if (!idType) {
            setError("Veuillez sélectionner le type d'incident correspoondant!");
            return false
        }

        try {
            setSubmitting(true);
            setError(null);

            const incident: CreateIncidentDTO = {
                datetime_incident: formatToLocalDateTime(dateTime),
                description: description,
                image: image(),
                id_severity: idSeverity,
                id_nursery_type_incident: idType
            };

            const uuid = await IncidentService.addIncident(incident);
            console.info(`uuid: ${uuid}, datetime: ${dateTime}, description: ${description}, image: ${image()}, id_severity: ${idSeverity}, id_type: ${idType}`);

            incidentInitialized();
            setSuccess(`Incident enregistré avec succès!`);
            return true;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Erreur lors de l'enregistrement de l'incident!";
            setError(errorMessage);

            if (__DEV__) {
                console.error(error);
            }

            return false;
        } finally {
            setSubmitting(false);
        }
    }, [dateTime, description, image, idSeverity, idType]);

    const handleDescription = useCallback( (newDescription: string) => {
        setDescription(newDescription);
        setError(null);
        setSuccess(null);
    }, []);

    const handleIdSeverity = useCallback( (newIdSeverity: number) => {
        setIdSeverity(newIdSeverity);
        setError(null);
        setSuccess(null);
    }, []);

    const handleIdType = useCallback( (newIdType: number) => {
        setIdType(newIdType);
        setError(null);
        setSuccess(null);
    }, []);

    const incidentInitialized = useCallback( () => {
        setDateTime(new Date());
        setDescription(null);
        resetImage();
        setIdSeverity(null);
        setIdType(null);
        setSubmitting(false);
        setError(null);
        setSuccess(null);
    }, []);

    return {
        dateTime,
        description,
        idSeverity,
        idType,

        incidents,
        loading,
        submitting,
        error,
        success,

        loadIncidents,
        createIncident,
        handleDescription,
        handleIdSeverity,
        handleIdType,
        incidentInitialized,
        ...datetime,
        ...imagePicker,

        isFormValid: !!dateTime && !!description && !!idSeverity && !!idType
    };
}