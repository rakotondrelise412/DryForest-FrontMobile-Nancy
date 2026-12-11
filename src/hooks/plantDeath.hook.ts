import { useCallback, useState } from "react";
import { PlantDeathService } from "../services/plantDeath.service";
import { CreatePlantDeathDTO } from "../types/dto/plantDeath.dto";
import { formatToLocalDate } from "../utils/date";
import { useDateTime } from "./dateTime.hook";
import { PlantDeath } from "../types/entities/monitoring.entity";

export const usePlantDeath = () => {
    const {
        date: datePlantDeath,
        setDate: setDatePlantDeath,
        ...datetime
    } = useDateTime();
    const [plantDeathQty, setPlantDeathQty] = useState<number | null>(null);
    const [uuidPlotting, setUuidPlotting] = useState<string | null>(null);
    
    const [qtyCorrect, setQtyCorrect] = useState(true);
    const [errorQty, setErrorQty] = useState<string | null>(null);
    
    const [plantDeaths, setPlantDeaths] = useState<PlantDeath[]>([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
        
    const loadPlantDeaths = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);
            
            const plantDeaths = await PlantDeathService.findAll();
            setPlantDeaths(plantDeaths);    
        } catch (error) {
            setError('Erreur lors de la chargement des suivis!');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const createPlantDeath = useCallback( async (): Promise<boolean> => {
        if (!qtyCorrect) {
            setError('Quantité incorrecte!');
            return false;
        }
        if (!datePlantDeath) {
            setError('Date obligatoire!');
            return false;
        };
        if (!plantDeathQty) {
            setError('Veuillez saisir la quantité de mort!');
            return false;
        };
        if (!uuidPlotting) {
            setError('Veuillez choisir le semis correspondant!');
            return false;
        };

        try {
            setSubmitting(true);
            setError(null);

            const plantDeath: CreatePlantDeathDTO = {
                date_plant_death: formatToLocalDate(datePlantDeath),
                quantity: plantDeathQty,
                uuid_plotting: uuidPlotting
            }
            const uuid = await PlantDeathService.addPlantDeath(plantDeath);
            console.info(`uuid: ${uuid}, date_plant_death: ${datePlantDeath}, quantity: ${plantDeathQty}, uuid_plotting: ${uuidPlotting}`)

            plantDeathInitialized();
            setSuccess(`Suivi de mort enregistré avec succès!`);
            return true;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Erreur lors de l'enregistrement de la suivie de mort!";
            setError(errorMessage);

            if (__DEV__) {
                console.error(error);
            }

            return false;
        } finally {
            setSubmitting(false);
        }
    }, [datePlantDeath, plantDeathQty, uuidPlotting]);

    const handlePlantDeathQty = useCallback( async (newPlantDeathQty: number) => {
        setPlantDeathQty(newPlantDeathQty);
        setError(null);
        setSuccess(null);

        setQtyCorrect(true);
        setErrorQty(null);

        if (uuidPlotting && newPlantDeathQty > 0) {
            const qtyCorrect = await PlantDeathService.qtyCorrect(uuidPlotting, newPlantDeathQty);
            if (!qtyCorrect) {
                setErrorQty("❌ Quantité supérieure à la quantité des germés");
            }
        }
    }, [uuidPlotting]);

    const handleUuidPlotting = useCallback( async (newUuidPlotting: string) => {
        setUuidPlotting(newUuidPlotting);
        setError(null);
        setSuccess(null);

        setQtyCorrect(true);
        setErrorQty(null);

        if (plantDeathQty && plantDeathQty > 0) {
            const qtyCorrect = await PlantDeathService.qtyCorrect(newUuidPlotting, plantDeathQty);
            if (!qtyCorrect) {
                setErrorQty("❌ Quantité supérieure à la quantité des germés");
            }
        }
    }, [plantDeathQty]);

    const plantDeathInitialized = useCallback( () => {
        setDatePlantDeath(new Date());
        setPlantDeathQty(null);
        setUuidPlotting(null);
        setSubmitting(false);
        setError(null);
        setSuccess(null);
        setQtyCorrect(true);
        setErrorQty(null);
    }, []);

    return {
        datePlantDeath,
        plantDeathQty,
        uuidPlotting,

        qtyCorrect,
        errorQty,

        plantDeaths,
        loading,
        submitting,
        error,
        success,

        loadPlantDeaths,
        createPlantDeath,
        handlePlantDeathQty,
        handleUuidPlotting,
        plantDeathInitialized,
        ...datetime,

        isFormValid: !!datePlantDeath && !!plantDeathQty && !!uuidPlotting && qtyCorrect
    };
}