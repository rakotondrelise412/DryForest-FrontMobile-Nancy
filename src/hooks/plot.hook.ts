import { useCallback, useState } from "react"
import { CreatePlotDTO, ViewPlotCapacity } from "../types/dto/plot.dto";
import { PlotService } from "../services/plot.service";
import { Plot } from "../types/entities/plot.entity";

export const usePlot = () => {
    const [namePlot, setNamePlot] = useState<string | null>(null);
    const [widthPlot, setWidthPlot] = useState<number | null>(null);
    const [lengthPlot, setLengthPlot] = useState<number | null>(null);

    const [plots, setPlots] = useState<Plot[]>([]);
    const [plotCapacities, setPlotCapacities] = useState<ViewPlotCapacity[]>([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const loadPlots = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const plots = await PlotService.findAll();
            setPlots(plots);
        } catch (error) {
            setError('Erreur lors du chargement des parcelles!');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const loadPlotsInactive = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const plots = await PlotService.findAllInactive();
            setPlots(plots);
        } catch (error) {
            setError('Erreur lors du chargement des parcelles!');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const loadPlotsWithCapacity = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const plots = await PlotService.findAllWithCapacity();
            setPlotCapacities(plots);
        } catch (error) {
            setError('Erreur lors du chargement des parcelles!');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const loadPlotsFree = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const plots = await PlotService.findAllFree();
            setPlots(plots);
        } catch (error) {
            setError('Erreur lors du chargement des parcelles!');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const loadPlotsActiveGerm = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const plots = await PlotService.findAllActiveGerm();
            setPlots(plots);
        } catch (error) {
            setError('Erreur lors du chargement des parcelles!');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const loadPlotsActiveDeath = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const plots = await PlotService.findAllActiveDeath();
            setPlots(plots);
        } catch (error) {
            setError('Erreur lors du chargement des parcelles!');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const createPlot = useCallback( async (): Promise<boolean> => {
        if (!namePlot) {
            setError('Nom obligatoire!');
            return false;
        }
        if (!widthPlot || !lengthPlot) {
            setError('Mesure obligatoire!');
            return false;
        }

        try {
            setSubmitting(true);
            setError(null);

            const plot: CreatePlotDTO = {
                name: namePlot,
                width: widthPlot,
                length: lengthPlot
            }

            const uuid = await PlotService.addPlot(plot);
            console.info(`uuid: ${uuid}, name: ${namePlot}, width: ${widthPlot}, length: ${lengthPlot}`);
            await loadPlots();

            plotInitialized();
            setSuccess('Parcelle enregistré avec succès!');
            return true;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Erreur lors de la création de parcelle!';
            setError(errorMessage);

            if (__DEV__) {
                console.error(error);
            }

            return false
        } finally {
            setSubmitting(false);
        }
    }, [namePlot, widthPlot, lengthPlot]);

    const handleNamePlot = useCallback( (newNamePlot: string) => {
        setNamePlot(newNamePlot);
        setError(null);
        setSuccess(null);
    }, []);

    const handleWidthPlot = useCallback( (newWidthPlot: number) => {
        setWidthPlot(newWidthPlot);
        setError(null);
        setSuccess(null);
    }, []);

    const handleLengthPlot = useCallback( (newLengthPlot: number) => {
        setLengthPlot(newLengthPlot);
        setError(null);
        setSuccess(null);
    }, []);

    const plotInitialized = useCallback( () => {
        setNamePlot(null);
        setWidthPlot(null);
        setLengthPlot(null);
        setSubmitting(false);
        setError(null);
        setSuccess(null);
    }, []);

    return {
        namePlot,
        widthPlot,
        lengthPlot,

        plots,
        plotCapacities,
        loading,
        submitting,
        error,
        success,

        loadPlots,
        loadPlotsInactive,
        loadPlotsWithCapacity,
        loadPlotsFree,
        loadPlotsActiveGerm,
        loadPlotsActiveDeath,
        createPlot,
        handleNamePlot,
        handleWidthPlot,
        handleLengthPlot,
        plotInitialized,

        isFormValid: !!namePlot && !!widthPlot && !!lengthPlot
    }
}