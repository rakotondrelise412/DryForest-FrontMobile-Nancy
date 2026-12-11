import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useConfig } from '@/src/hooks/config.hook';

export default function ConfigScreen() {
    const { 
        isLoading, 
        sites, 
        domains, 
        selectedDomain, 
        selectedSite, 
        handleDomain, 
        handleIdSite, 
        loadConfigData,
        saveConfiguration 
    } = useConfig();

    useEffect(() => {
        loadConfigData();
    }, [loadConfigData]);

    const handleSave = async () => {
        try {
            await saveConfiguration();
        } catch (e: any) {
            Alert.alert("Erreur", e.message);
        }
    };

    if (isLoading) {
        return (
            <View style={[styles.bg, styles.center]}>
                <ActivityIndicator size="large" color="#fff" />
            </View>
        );
    }

    return (
        <ScrollView style={styles.bg} contentContainerStyle={styles.container}>
            <Text style={styles.title}>CONFIGURATION</Text>
            
            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Choisir le domaine</Text>
                {domains.map((domain) => (
                    <TouchableOpacity 
                        key={`domain-${domain.id}`} // KEY UNIQUE ICI
                        style={styles.radioButton}
                        onPress={() => handleDomain(domain.id)}
                    >
                        <Ionicons 
                            name={selectedDomain === domain.id ? "radio-button-on" : "radio-button-off"} 
                            size={24} 
                            color="#C36922" 
                        />
                        <Text style={styles.radioLabel}>{domain.label}</Text>
                    </TouchableOpacity>
                ))}

                <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Choisir le site</Text>
                <View style={selectedDomain !== 'nursery' && styles.disabledZone}>
                    {sites.map((site) => (
                        <TouchableOpacity 
                            key={`site-${site.id_site}`} // KEY UNIQUE ICI
                            style={styles.radioButton}
                            disabled={selectedDomain !== 'nursery'}
                            onPress={() => handleIdSite(site.id_site)}
                        >
                            <Ionicons 
                                name={selectedSite === site.id_site ? "radio-button-on" : "radio-button-off"} 
                                size={22} 
                                color={selectedDomain === 'nursery' ? "#C36922" : "#ccc"} 
                            />
                            <Text style={[
                                styles.radioLabel, 
                                selectedDomain !== 'nursery' && { color: '#ccc' }
                            ]}>
                                {site.name}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity 
                    style={[styles.btn, (selectedDomain === 'nursery' && !selectedSite) && styles.btnDisabled]} 
                    onPress={handleSave}
                    disabled={selectedDomain === 'nursery' && !selectedSite}
                >
                    <Text style={styles.btnText}>VALIDER</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    bg: { flex: 1, backgroundColor: "#8e4f3f" },
    container: { padding: 20, paddingTop: 60, paddingBottom: 40 },
    center: { justifyContent: 'center', alignItems: 'center' },
    title: { color: "#fff", fontSize: 28, fontWeight: "900", textAlign: 'center', marginBottom: 30 },
    card: { backgroundColor: '#fff', borderRadius: 20, padding: 20 },
    sectionTitle: { fontSize: 16, fontWeight: '700', color: '#8e4f3f', marginBottom: 15 },
    radioButton: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        paddingVertical: 12, 
        borderBottomWidth: 1, 
        borderBottomColor: '#f0f0f0' 
    },
    radioLabel: { marginLeft: 10, fontSize: 16, color: '#333' },
    disabledZone: { opacity: 0.4 },
    btn: { 
        backgroundColor: "#C36922", 
        padding: 16, 
        borderRadius: 25, 
        marginTop: 30, 
        alignItems: 'center' 
    },
    btnDisabled: { backgroundColor: '#ccc' },
    btnText: { color: "#fff", fontWeight: "700", fontSize: 16 }
});