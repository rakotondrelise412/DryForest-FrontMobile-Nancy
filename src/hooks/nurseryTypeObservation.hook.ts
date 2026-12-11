import { useCallback, useState } from "react";
import { TypeObservation } from "../types/entities/nurseryObservation.entity";
import { TypeObservationService } from "../services/nurseryTypeObservation.service";

export const useTypeObservation = () => {
    const [types, setTypes] = useState<TypeObservation[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadTypes = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const typesObservation = await TypeObservationService.findAll();
            setTypes(typesObservation);
        } catch (error) {
            setError("Erreur lors du chargement des types d'observations");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        types,
        loading,
        error,

        loadTypes
    };
}