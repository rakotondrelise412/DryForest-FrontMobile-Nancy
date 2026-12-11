import React from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { useIncident } from "@/src/hooks/nurseryIncident.hook";
import { useFocusEffect } from "@react-navigation/native";
import { formatDatabaseDateTimeToFrench } from "@/src/utils/datetime";

export default function IncidentListScreen() {
    const router = useRouter();
    const { incidents, loading, loadIncidents } = useIncident();

    useFocusEffect(
        React.useCallback(() => {
            loadIncidents();
        }, [loadIncidents])
    );

    // Fonction pour obtenir la couleur selon la gravité
    const getSeverityColor = (severity: string | undefined) => {
        switch (severity?.toUpperCase()) {
            case 'FAIBLE':
                return styles.lowSeverity;
            case 'MOYEN':
                return styles.mediumSeverity;
            case 'GRAVE':
                return styles.highSeverity;
            default:
                return styles.unknownSeverity;
        }
    };

    // Fonction pour obtenir le libellé de gravité
    const getSeverityLabel = (severity: string | undefined) => {
        switch (severity?.toUpperCase()) {
            case 'FAIBLE':
                return 'Faible';
            case 'MOYEN':
                return 'Moyen';
            case 'GRAVE':
                return 'Grave';
            default:
                return severity || 'Inconnu';
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Liste des Incidents</Text>
            
            {/* Bouton Créer */}
            <TouchableOpacity 
                style={styles.createButton}
                onPress={() => router.push("/suivi-pepiniere/incident/form")}
            >
                <Text style={styles.createButtonText}>+ Signaler un incident</Text>
            </TouchableOpacity>

            {/* Tableau */}
            <View style={styles.tableOuterContainer}>
                <ScrollView 
                    horizontal={true}
                    showsHorizontalScrollIndicator={true}
                >
                    <View style={styles.table}>
                        {/* En-tête du tableau */}
                        <View style={styles.tableHeader}>
                            <Text style={[styles.headerCell, styles.cellDateTime]}>Date & Heure</Text>
                            <Text style={[styles.headerCell, styles.cellType]}>Type d&apos;incident</Text>
                            <Text style={[styles.headerCell, styles.cellDescription]}>Description</Text>
                            <Text style={[styles.headerCell, styles.cellSeverity]}>Gravité</Text>
                        </View>

                        {/* Contenu du tableau */}
                        {loading ? (
                            <View style={styles.loadingRow}>
                                <ActivityIndicator size="large" />
                            </View>
                        ) : (
                            <View style={styles.tableBody}>
                                {incidents.map((item) => (
                                    <View key={item.uuid_nursery_incident} style={styles.tableRow}>
                                        {/* Colonne Date & Heure */}
                                        <View style={[styles.cell, styles.cellDateTime]}>
                                            <Text style={styles.cellText} numberOfLines={2}>
                                                {item.datetime_incident ? 
                                                    formatDatabaseDateTimeToFrench(item.datetime_incident) : 
                                                    "Date inconnue"
                                                }
                                            </Text>
                                        </View>

                                        {/* Colonne Type d'incident */}
                                        <View style={[styles.cell, styles.cellType]}>
                                            <Text style={styles.cellText} numberOfLines={2}>
                                                {item.type_name || "Non spécifié"}
                                            </Text>
                                        </View>

                                        {/* Colonne Description */}
                                        <View style={[styles.cell, styles.cellDescription]}>
                                            <Text style={styles.cellText} numberOfLines={3}>
                                                {item.description || "Aucune description"}
                                            </Text>
                                        </View>

                                        {/* Colonne Gravité */}
                                        <View style={[styles.cell, styles.cellSeverity]}>
                                            <View style={[styles.severityBadge, getSeverityColor(item.severity_name)]}>
                                                <Text style={styles.severityText}>
                                                    {getSeverityLabel(item.severity_name)}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                ))}
                                
                                {/* Message si vide */}
                                {incidents.length === 0 && (
                                    <View style={styles.emptyRow}>
                                        <Text style={styles.emptyText}>Aucun incident signalé</Text>
                                        <Text style={styles.emptySubtext}>
                                            Tous les systèmes fonctionnent normalement
                                        </Text>
                                    </View>
                                )}
                            </View>
                        )}
                    </View>
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
        padding: 16,
    },
    title: { 
        fontSize: 20, 
        fontWeight: "700", 
        marginBottom: 16, 
        textAlign: "center",
        color: "#333",
    },
    createButton: {
        backgroundColor: "#C36922",
        padding: 16,
        borderRadius: 8,
        alignItems: "center",
        marginBottom: 16,
    },
    createButtonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16,
    },
    tableOuterContainer: {
        backgroundColor: "#fff",
        borderRadius: 8,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    table: {
        minWidth: 800,
    },
    tableHeader: {
        flexDirection: "row",
        backgroundColor: "#C36922",
        paddingVertical: 12,
        paddingHorizontal: 8,
    },
    headerCell: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 14,
        textAlign: "center",
        paddingHorizontal: 8,
    },
    tableBody: {
        // Hauteur déterminée par les enfants
    },
    tableRow: {
        flexDirection: "row",
        borderBottomWidth: 1,
        borderBottomColor: "#f0f0f0",
        paddingVertical: 12,
        paddingHorizontal: 8,
        alignItems: "center",
        minHeight: 80,
    },
    loadingRow: {
        padding: 40,
        alignItems: "center",
    },
    emptyRow: {
        padding: 40,
        alignItems: "center",
    },
    cell: {
        paddingHorizontal: 8,
        justifyContent: "center",
    },
    cellText: {
        fontSize: 14,
        color: "#333",
        textAlign: "left",
    },
    timeText: {
        fontSize: 12,
        color: "#666",
        marginTop: 2,
    },
    severityBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        alignSelf: 'center',
    },
    lowSeverity: {
        backgroundColor: "#e8f5e8", // Vert clair
    },
    mediumSeverity: {
        backgroundColor: "#fff3cd", // Jaune clair
    },
    highSeverity: {
        backgroundColor: "#f8d7da", // Rouge clair
    },
    unknownSeverity: {
        backgroundColor: "#e2e3e5", // Gris
    },
    severityText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#333",
    },
    // Largeurs des colonnes
    cellDateTime: {
        width: 120,
    },
    cellType: {
        width: 140,
    },
    cellDescription: {
        width: 250,
    },
    cellSeverity: {
        width: 100,
    },
    cellAction: {
        width: 60,
        alignItems: "center",
    },
    actionButton: {
        backgroundColor: "#E8F4FD",
        padding: 6,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: "#007AFF",
    },
    actionButtonText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#007AFF",
    },
    emptyText: {
        fontSize: 16,
        color: "#666",
        textAlign: "center",
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: "#999",
        textAlign: "center",
    },
});