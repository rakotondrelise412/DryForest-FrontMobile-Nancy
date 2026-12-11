import { API_BASE_URL } from "../config/api";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Config } from "../types/dto/config.dto";

export const ConfigService = {
    getDomains() {
        return [
            { id: 'nursery', label: 'Suivi Pépinière' },
            { id: 'reforestation', label: 'Reboisement & Patrouille' }
        ];
    },

    async getAvailableSites() {
        const response = await fetch(`${API_BASE_URL}/api/mobile/sites`);
        if (!response.ok) throw new Error("Impossible de récupérer les sites");

        return await response.json();
    },

    async getStoredConfig(): Promise<Config | null> {
        try {
            const config = await AsyncStorage.getItem('app_config');
            console.log(`config: ${config}`);
            
            return config ? JSON.parse(config) : null;
        } catch (error) {
            console.error("Erreur lors de la lecture de la config:", error);
            return null;
        }
    },
    
    async resetConfig(): Promise<void> {
        await AsyncStorage.removeItem('app_config');
        await AsyncStorage.removeItem('last_sync');
    }
};