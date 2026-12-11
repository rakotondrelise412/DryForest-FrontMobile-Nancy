import { useCallback, useState } from "react"
import { CreatePlotCapacityDTO } from "../types/dto/plotCapacity.dto";
import { PlotCapacityService } from "../services/plotCapacity.service";
import { PlotCapacity } from "../types/entities/plot.entity";

export const usePlotCapacity = (uuidPlotFormParams?: string) => {
    const [quantityPot, setQuantityPot] = useState<number | null>(null);
    const [uuidPlot, setUuidPlot] = useState<string | null>(null);
    const [idPot, setIdPot] = useState<number | null>(null);

    const [plotCapacity, setPlotCapacity] = useState<PlotCapacity | null>(null);
    const [plotCapacities, setPlotCapacities] = useState<PlotCapacity[]>([]);

    const [exists, setExists] = useState(false);
    const [active, setActive] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const loadPlotCapacityActive = useCallback( async (plotUuid: string): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const plotCapacity = await PlotCapacityService.findActive(plotUuid);
            setPlotCapacity(plotCapacity);
        } catch (error) {
            setError('Erreur lors de la chargement de la capacitée!');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const loadPlotCapacitiesActive = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const plotCapacities = await PlotCapacityService.findAllActive();
            setPlotCapacities(plotCapacities);
        } catch (error) {
            setError('Erreur lors de la chargement des capacités!');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const createPlotCapacity = useCallback( async (): Promise<boolean> => {
        if (!quantityPot) {
            setError('Veuillez remplir la quantité de pot!');
            return false;
        }
        if (!uuidPlot) {
            setError('Veillez sélectionner la parcelle correspondante!');
            return false;
        }
        if (!idPot) {
            setError('Veuillez sélectionner le pot correspondant!');
            return false;
        }

        try {
            setSubmitting(true);
            setError(null);

            const plotCapacity: CreatePlotCapacityDTO = {
                quantity: quantityPot,
                uuid_plot: uuidPlot,
                id_pot: idPot
            };

            const result = await PlotCapacityService.addPlotCapacity(plotCapacity);
            console.info(`uuid: ${result.uuid}, quantity_pot: ${quantityPot}, uuid_plot: ${uuidPlot}, id_pot: ${idPot}`);

            await plotCapacityInitialized();
            
            if (result.status === 'updated') {
                setSuccess('Capacité de la parcelle mise à jour avec succès!');
            }
            else if (result.status === 'created') {
                setSuccess('Capacité de la parcelle enregistrer avec succès!');
            }
            else {
                setSuccess('Capacité de la parcelle déjà à jour!');
            }
            
            return true;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Erreur lors de l'enregistrement de la capacité!";
            setError(errorMessage);

            if (__DEV__) {
                console.error(error);
            }

            return false;
        } finally {
            setSubmitting(false);
        }
    }, [quantityPot, uuidPlot, idPot]);

    const handleQuantityPot = useCallback( (newQuantityPot: number) => {
        setQuantityPot(newQuantityPot);
        setError(null);
        setSuccess(null);
    }, []);

    const handleUuidPlot = useCallback( async (newUuidPlot: string) => {
        setUuidPlot(newUuidPlot);
        setError(null);
        setSuccess(null);

        setExists(false);
        setActive(false);

        if (idPot) {
            const pc = await PlotCapacityService.findByPlotAndPot(newUuidPlot, idPot);
            if (pc) {
                setQuantityPot(pc.quantity);
                setExists(true);
                setActive(pc.is_active === 1 ? true : false);
            }
        }
    }, [idPot]);

    const handleIdPot = useCallback( async (newIdPot: number) => {
        setIdPot(newIdPot);
        setError(null);
        setSuccess(null);

        setExists(false);
        setActive(false);

        if (uuidPlot) {
            const pc = await PlotCapacityService.findByPlotAndPot(uuidPlot, newIdPot);
            if (pc) {
                setQuantityPot(pc.quantity);
                setExists(true);
                setActive(pc.is_active === 1 ? true : false);
            }
        }
    }, [uuidPlot]);
  
    const plotCapacityInitialized = useCallback( async () => {
        if (uuidPlotFormParams) {
            setUuidPlot(uuidPlotFormParams);

            await loadPlotCapacityActive(uuidPlotFormParams);
            if (plotCapacity) {
                setIdPot(plotCapacity.id_pot);
                setQuantityPot(plotCapacity.quantity);
                setPlotCapacity(plotCapacity);
            }    
        } else {
            setUuidPlot(null);
            setIdPot(null);
            setQuantityPot(null);
            setPlotCapacity(null);
        }

        setSubmitting(false);
        setError(null);
        setSuccess(null);
        setActive(false);
        setExists(false);    
    }, [uuidPlotFormParams]);
  
    return {
        quantityPot,
        uuidPlot,
        idPot,
        
        plotCapacity,
        plotCapacities,
        exists,
        active,
        loading,
        submitting,
        error,
        success,

        loadPlotCapacityActive,
        loadPlotCapacitiesActive,
        createPlotCapacity,
        handleQuantityPot,
        handleUuidPlot,
        handleIdPot,
        plotCapacityInitialized,

        isFormValid: !!quantityPot && !!uuidPlot && !!idPot
    }
}