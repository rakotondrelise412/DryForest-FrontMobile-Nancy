import { useCallback, useState } from "react"
import { Person } from "../types/entities/user.entity";
import { PersonService } from "../services/person.service";

export const usePerson = () => {
    const [persons, setPersons] = useState<Person[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadPersons = useCallback( async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);

            const persons = await PersonService.findAll();
            setPersons(persons);
        } catch (error) {
            setError('Erreur lors du chargement des personnes');
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        persons,
        loading,
        error,

        loadPersons
    };
}