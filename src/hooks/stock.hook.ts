import { useCallback, useState } from "react"
import { CreateSpeciesStockDTO } from "../types/dto/stock.dto";
import { formatToLocalDate } from "../utils/date";
import { StockService } from "../services/stock.service";
import { useDateTime } from "./dateTime.hook";

export const useStock = () => {
    const {
        date: dateStock,
        setDate: setDateStock,
        ...datetime
    } = useDateTime();

    const [idSpecies, setIdSpecies] = useState<number | null>(null);
    const [quantity, setQuantity] = useState<number | null>(null);

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const createStock = useCallback ( async (): Promise<boolean> => {
        if (!dateStock) {
            setError('Date obligatoire!');
            return false;
        }
        if (!idSpecies) {
            setError('Veuillez choisir une espèce!');
            return false;
        }
        if (!quantity || quantity <= 0) {
            setError('Veuillez indiquer la quantité stocké!');
            return false;
        }

        try {
            setSubmitting(true);
            setError(null);

            const stock: CreateSpeciesStockDTO = {
                date_stock: formatToLocalDate(dateStock),
                id_species: idSpecies,
                quantity: quantity,
                is_in: 1
            }

            const uuid = await StockService.addStock(stock);
            console.info(`uuid: ${uuid}, date_stock: ${stock.date_stock}, idSpecies: ${idSpecies}, quantity: ${quantity}, is_in: ${stock.is_in}`);

            stockInitialized();
            setSuccess("Stock enregistré avec succès!");
            return true;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Erreur lors de l'enregistrement de stock!";
            setError(errorMessage);

            if (__DEV__) {
                console.error(error);
            }

            return false;
        } finally {
            setSubmitting(false);
        }
    }, [dateStock, idSpecies, quantity]);

    const handleIdSpecies = useCallback( (newIdSpecies: number) => {
        setIdSpecies(newIdSpecies);
        setError(null);
        setSuccess(null);
    }, []);

    const handleQuantity = useCallback( (newQuantity: number) => {
        setQuantity(newQuantity);
        setError(null);
        setSuccess(null);
    }, []);

    const stockInitialized = useCallback( () => {
        setDateStock(new Date());
        setIdSpecies(null);
        setQuantity(null);
        setSubmitting(false);
        setError(null);
        setSuccess(null);
    }, []);

    return {
        dateStock,
        idSpecies,
        quantity,

        submitting,
        error,
        success,

        createStock,
        handleIdSpecies,
        handleQuantity,
        stockInitialized,
        ...datetime,

        isFormValid: !!dateStock && !!idSpecies && !!quantity && quantity > 0
    }
}