import { useCallback, useState } from "react";
import { Pot } from "../types/entities/pot.entity";
import { PotService } from "../services/pot.service";

export const usePot = () => {
    const [pots, setPots] = useState<Pot[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadPots = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const pots = await PotService.findAll();
            setPots(pots);
        } catch (error) {
            setError('Erreur lors du chargement des pots!');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        pots,
        loading,
        error,
        
        loadPots
    };
}