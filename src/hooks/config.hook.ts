import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { ConfigService } from '@/src/services/config.service';
import { Site } from '../types/entities/site.entity';
import { Config } from '../types/dto/config.dto';

export const useConfig = () => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [sites, setSites] = useState<Site[]>([]);
    const [domains, setDomains] = useState<{ id: string; label: string }[]>([]);
    
    const [selectedDomain, setSelectedDomain] = useState("");
    const [selectedSite, setSelectedSite] = useState<number | null>(null);

    const [isConfigChecked, setIsConfigChecked] = useState(false);
    const [hasConfig, setHasConfig] = useState(false);

    const [config, setConfig] = useState<Config | null>(null);

    const loadStoredConfig = useCallback(async () => {
        const config = await ConfigService.getStoredConfig();
        setConfig(config);
    }, []);

    const loadConfigData = useCallback(async () => {
        try {
            const sites = await ConfigService.getAvailableSites();
            setSites(sites);
            if (sites.length > 0) {
                setSelectedSite(sites[0].id_site);
            }

            const domains = ConfigService.getDomains();
            setDomains(domains);
            setSelectedDomain(domains[0].id);
        } catch (error) {
            console.error("Erreur lors de la récupération des données:", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const checkConfig = useCallback(async () => {
        try {
            const config = await AsyncStorage.getItem("app_config");
            setHasConfig(!!config);
        } catch (e) {
            setHasConfig(false);
        } finally {
            setIsConfigChecked(true);
        }
    }, []);

    const saveConfiguration = useCallback(async () => {
        if (!selectedDomain) {
            throw new Error("Le domaine n'est pas sélectionné.");
        }

        if (selectedDomain === 'nursery' && !selectedSite) {
            throw new Error("Veuillez sélectionner un site pour continuer.");
        }

        const configData: Config = {
            domain: selectedDomain,
            id_site: selectedSite,
            isConfigured: true,
            updatedAt: new Date().toISOString()
        };
        
        console.log(`Données envoyées au stockage: ${JSON.stringify(configData)}`);

        await AsyncStorage.setItem('app_config', JSON.stringify(configData));
        
        router.replace('/(auth)/login');
    }, [selectedSite, selectedDomain, router]);

    const handleIdSite = useCallback( (newIdSite: number | null) => {
        console.log("Nouveau site sélectionné:", newIdSite);
        setSelectedSite(newIdSite);
    }, []);

    const handleDomain = useCallback( (newDomain: string) => {
        console.log("Nouveau domaine sélectionné:", newDomain);
        if (newDomain !== 'nursery') handleIdSite(null);

        setSelectedDomain(newDomain);
    }, []);

    return {
        isLoading,
        sites,
        domains,
        selectedSite,
        selectedDomain,
        isConfigChecked,
        hasConfig,

        handleIdSite,
        handleDomain,

        checkConfig,
        loadConfigData,
        loadStoredConfig,
        saveConfiguration,

        isNursery: config?.domain === 'nursery',
        isReforestation: config?.domain === 'reforestation'
    };
};