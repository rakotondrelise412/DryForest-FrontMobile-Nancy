import { useCallback, useState } from "react";
import { TypeIncident } from "../types/entities/nurseryIncident.entity";
import { TypeIncidentService } from "../services/nurseryTypeIncident.service";

export const useTypeIncident = () => {
    const [types, setTypes] = useState<TypeIncident[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadTypes = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const typesIncident = await TypeIncidentService.findAll();
            setTypes(typesIncident);
        } catch (error) {
            setError("Erreur lors du chargement des types d'incidents");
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