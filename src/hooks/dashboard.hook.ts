import { useCallback, useState } from "react";
import { PlotCapacityService } from "../services/plotCapacity.service";
import { SpeciesTypeService } from "../services/speciesType.service";
import { CapacityTotalDTO } from "../types/dto/plotCapacity.dto";
import { StatSpeciesDTO, TotalSpeciesTypeDTO, TotalStatSpeciesDTO } from "../types/dto/species.dto";
import { SpeciesService } from "../services/species.service";

export const useNurseryDashbord = () => {
    const [capacityTotal, setCapacityTotal] = useState<CapacityTotalDTO | null>(null);
    const [totalSpeciesType, setTotalSpeciesType] = useState<Record<string, TotalSpeciesTypeDTO>>({});
    const [statSpecies, setStatSpecies] = useState<StatSpeciesDTO[]>([]);
    const [totalStatSpecies, setTotalStatSpecies] = useState<TotalStatSpeciesDTO | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    const loadCpacityTotal = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const total = await PlotCapacityService.findCapacityTotal();
            setCapacityTotal(total);
        } catch (error) {
            setError("Erreur lors de la chargement de la capacité total de la pépinière!");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []); 

    const loadTotalSpeciesType = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const totals = await SpeciesTypeService.findAllTotal();
            for (const total of totals) {
                const name = total.name;
                setTotalSpeciesType(prevTotal => ({
                    ...prevTotal,
                    [name]: total
                }))
            }
        } catch (error) {
            setError("Erreur lors de la chargement de la quantité total par espèce de la pépinière!");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    const loadStatSpecies = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const stat = await SpeciesService.findStat();
            setStatSpecies(stat);
            setTotalStatSpecies(SpeciesService.calculTotalStat(stat));
        } catch (error) {
            setError("Erreur lors de la chargement de la statistique par espèce de la pépinière!");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        capacityTotal,
        totalSpeciesType,
        statSpecies,
        totalStatSpecies,
        loading,
        error,

        loadCpacityTotal,
        loadTotalSpeciesType,
        loadStatSpecies
    }
}