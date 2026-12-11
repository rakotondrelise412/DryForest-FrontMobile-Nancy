import { useCallback, useState } from "react"
import { CreateGerminationDTO } from "../types/dto/germination.dto";
import { formatToLocalDate } from "../utils/date";
import { GerminationService } from "../services/germination.service";
import { useDateTime } from "./dateTime.hook";
import { Germination } from "../types/entities/monitoring.entity";

export const useGermination = () => {
    const {
        date: dateGermination,
        setDate: setDateGermination,
        ...datetime
    } = useDateTime();
    const [germinationQty, setGerminationQty] = useState<number | null>(null);
    const [uuidPlotting, setUuidPlotting] = useState<string | null>(null);
    
    const [qtyCorrect, setQtyCorrect] = useState(true);
    const [errorQty, setErrorQty] = useState<string | null>(null);

    const [germinations, setGerminations] = useState<Germination[]>([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    
    const loadGerminations = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);
            
            const germinations = await GerminationService.findAll();
            setGerminations(germinations);    
        } catch (error) {
            setError('Erreur lors de la chargement des germinations!');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const createGermination = useCallback( async (): Promise<boolean> => {
        if (!qtyCorrect) {
            setError('Quantité incorrecte!');
            return false;
        }
        if (!dateGermination) {
            setError('Date obligatoire!');
            return false;
        };
        if (!germinationQty) {
            setError('Veuillez saisir la quantité de germination!');
            return false;
        };
        if (!uuidPlotting) {
            setError('Veuillez choisir le semis correspondant!');
            return false;
        };

        try {
            setSubmitting(true);
            setError(null);

            const germination: CreateGerminationDTO = {
                date_germination: formatToLocalDate(dateGermination),
                quantity: germinationQty,
                uuid_plotting: uuidPlotting
            }

            const uuid = await GerminationService.addGermination(germination);
            console.info(`uuid: ${uuid}, date_germination: ${formatToLocalDate(dateGermination)}, quantity: ${germinationQty}, uuid_plotting: ${uuidPlotting}`);
            loadGerminations();
            
            germinationIniialized();
            setSuccess(`Germination enregistré avec succès!`);
            return true;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Erreur lors de l'enregistrement de la suivie de germination!";
            setError(errorMessage);

            if (__DEV__) {
                console.error(error);
            }

            return false;
        } finally {
            setSubmitting(false);
        }
    }, [dateGermination, germinationQty, uuidPlotting]);

    const handleGerminationQty = useCallback( async (newGerminationQty: number) => {
        setGerminationQty(newGerminationQty);
        setError(null);
        setSuccess(null);

        setQtyCorrect(true);
        setErrorQty(null);

        if (uuidPlotting && newGerminationQty > 0) {
            const qtyCorrect = await GerminationService.qtyCorrect(uuidPlotting, newGerminationQty);
            if (!qtyCorrect) {
                setQtyCorrect(false);
                setErrorQty("❌ Quantité supérieure à la quantité du semis")
            }
        }
    }, [uuidPlotting]);

    const handleUuidPlotting = useCallback( async (newUuidPlotting: string) => {
        setUuidPlotting(newUuidPlotting);
        setError(null);
        setSuccess(null);

        setQtyCorrect(true);
        setErrorQty(null);

        if (germinationQty && germinationQty > 0) {
            const qtyCorrect = await GerminationService.qtyCorrect(newUuidPlotting, germinationQty);
            if (!qtyCorrect) {
                setQtyCorrect(false);
                setErrorQty("❌ Quantité supérieure à la quantité du semis");
            }
        }
    }, [germinationQty]);

    const germinationIniialized = useCallback( () => {
        setDateGermination(new Date());
        setGerminationQty(null);
        setUuidPlotting(null);
        setSubmitting(false);
        setError(null);
        setSuccess(null);
        setQtyCorrect(true);
        setErrorQty(null);
    }, []);

    return {
        dateGermination,
        germinationQty,
        uuidPlotting,

        qtyCorrect,
        errorQty,

        germinations,
        loading,
        submitting,
        error,
        success,

        loadGerminations,
        createGermination,
        handleGerminationQty,
        handleUuidPlotting,
        germinationIniialized,
        ...datetime,

        isFormValid: !!dateGermination && !!germinationQty && !!uuidPlotting && qtyCorrect
    };
}