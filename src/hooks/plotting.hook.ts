import { useCallback, useState } from "react";
import { CreatePlottingDTO } from "../types/dto/plotting.dto";
import { formatToLocalDate } from "../utils/date";
import { PlottingService } from "../services/plotting.service";
import { Plotting } from "../types/entities/monitoring.entity";
import { useDateTime } from "./dateTime.hook";
import { StockService } from "../services/stock.service";
import { CreateSpeciesStockDTO } from "../types/dto/stock.dto";
import { PlotService } from "../services/plot.service";

export const usePlotting = () => {
    const {
        date: datePlotting,
        setDate: setDatePlotting,
        ...datetime
    } = useDateTime();
    const [quantityPlotting, setQuantityPlotting] = useState<number | null>(null);
    const [uuidPlot, setUuidPlot] = useState<string | null>(null);
    const [idSpecies, setIdSpecies] = useState<number | null>(null);

    const [sufficient, setSufficient] = useState(true);
    const [stockError, setStockError] = useState<string | null>(null);

    const [plottings, setPlottings] = useState<Plotting[]>([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const loadPlottings = useCallback( async (uuid_plot?: string | null): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const targetUuid = uuid_plot || uuidPlot;

            if(targetUuid) {
                const plottings = await PlottingService.findAllActiveByPlot(targetUuid);
                setPlottings(plottings);
            }
            else {
                const plottings = await PlottingService.findAll();
                setPlottings(plottings);
            }

        } catch (error) {
            setError('Erreur lors de la chargement des semis!');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);
    
    const createPlotting = useCallback( async (): Promise<boolean> => {
        if (!sufficient) {
            setError('Quantité insuffisante en stock pour cette espèce!');
            return false;
        }

        if (!datePlotting) {
            setError('Date obligatoire!');
            return false;
        }
        if (!quantityPlotting) {
            setError('quantité obligatoire!');
            return false;
        }
        if (!uuidPlot) {
            setError('Veuillez sélectionner la parcelle correspondant!');
            return false;
        }
        if (!idSpecies) {
            setError("Veillez sélectionner l'espèce correspondant!");
            return false;
        }
    
        try {
            setSubmitting(true);
            setError(null);

            const stock: CreateSpeciesStockDTO = {
                date_stock: formatToLocalDate(datePlotting),
                quantity: quantityPlotting,
                id_species: idSpecies,
                is_in: 0
            };
    
            const plotting: CreatePlottingDTO = {
                date_plotting: formatToLocalDate(datePlotting),
                quantity: quantityPlotting,
                uuid_plot: uuidPlot,
                id_species: idSpecies
            };
            
            const uuid = await PlottingService.addPlotting(plotting);
            const uuid_stock = await StockService.addStock(stock);
            
            console.info(`uuid: ${uuid_stock}, date_stock: ${stock.date_stock}, idSpecies: ${idSpecies}, quantity: ${quantityPlotting}, is_in: ${stock.is_in}`);
            console.info(`uuid: ${uuid}, date_plotting: ${formatToLocalDate(datePlotting)}, quantity: ${quantityPlotting}, uuid_plot: ${uuidPlot}, id_species: ${idSpecies}`);
            await loadPlottings();

            plottingInitialized();
            setSuccess(`Semis enregistré avec succès!`);
            return true;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Erreur lors de la création de semis!';
            setError(errorMessage);

            if (__DEV__) {
                console.error(error);
            }
    
            return false
        } finally {
            setSubmitting(false);
        }
    }, [datePlotting, quantityPlotting, uuidPlot, idSpecies, sufficient]);

    const handleQuantityPlotting = useCallback( async (newQuantityPlotting: number) => {
        setQuantityPlotting(newQuantityPlotting);
        setError(null);
        setSuccess(null);
        
        setSufficient(true);
        setStockError(null);

        if (idSpecies && newQuantityPlotting > 0) {
            const isStockSufficient = await StockService.isQtyAvailable(idSpecies, newQuantityPlotting);
            if (!isStockSufficient) {
                setSufficient(false);
                setStockError('❌ Quantité supérieure au stock disponible');
            }
        }

        if (uuidPlot && newQuantityPlotting > 0) {
            const isQtyCorrect = await PlotService.qtyCorrect(uuidPlot, newQuantityPlotting);
            if (!isQtyCorrect) {
                setSufficient(false);
                setStockError('❌ Quantité supérieure à la capacité de la parcelle');
            }
        }
    }, [idSpecies]);

    const handleUuidPlot = useCallback( async (newUuidPlot: string) => {
        setUuidPlot(newUuidPlot);
        setError(null);
        setSuccess(null);
        loadPlottings(newUuidPlot);

        if (quantityPlotting && quantityPlotting > 0) {
            const isQtyCorrect = await PlotService.qtyCorrect(newUuidPlot, quantityPlotting);
            if (!isQtyCorrect) {
                setSufficient(false);
                setStockError('❌ Quantité supérieure à la capacité de la parcelle');
            }
        }
    }, [loadPlottings, quantityPlotting]);

    const handleIdSpecies = useCallback( async (newIdSpecies: number) => {
        setIdSpecies(newIdSpecies);
        setError(null);
        setSuccess(null);
        
        setSufficient(true);
        setStockError(null);

        if (quantityPlotting && quantityPlotting > 0) {
            const isStockSufficient = await StockService.isQtyAvailable(newIdSpecies, quantityPlotting);
            if (!isStockSufficient) {
                setSufficient(false);
                setStockError('❌ Quantité supérieure au stock disponible');
            }
        }
    }, [quantityPlotting]);

    const plottingInitialized = useCallback( () => {
        setDatePlotting(new Date());
        setQuantityPlotting(null);
        setUuidPlot(null);
        setIdSpecies(null);
        setSubmitting(false);
        setError(null);
        setSuccess(null);
        setSufficient(true);
        setStockError(null);

        setPlottings([]);
    }, []);

    return {
        datePlotting,
        quantityPlotting,
        uuidPlot,
        idSpecies,
        stockError,
        sufficient,

        plottings,
        loading,
        submitting,
        error,
        success,

        loadPlottings,
        createPlotting,
        handleQuantityPlotting,
        handleUuidPlot,
        handleIdSpecies,
        plottingInitialized,
        ...datetime,

        isFormValid: !!datePlotting && !!quantityPlotting && !!uuidPlot && !!idSpecies && sufficient
    };
}