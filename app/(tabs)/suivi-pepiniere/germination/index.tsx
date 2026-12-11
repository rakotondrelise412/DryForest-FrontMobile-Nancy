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
import { useGermination } from "@/src/hooks/germination.hook";
import { useFocusEffect } from "@react-navigation/native";
import { formatDatabaseDateToFrench } from "@/src/utils/date";
import { Germination } from "@/src/types/entities/monitoring.entity";

export default function GerminationListScreen() {
    const router = useRouter();
    const { germinations, loading, loadGerminations } = useGermination();

    useFocusEffect(
        React.useCallback(() => {
            loadGerminations();
        }, [loadGerminations])
    );

    // Fonction pour obtenir le nom de l'espèce
    const getSpeciesName = (Germination: Germination) => {
        return Germination.plotting?.species?.mg_name || Germination.plotting?.species?.fr_name || Germination.plotting?.species?.en_name || "Inconnu";
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Liste des suivis de germination</Text>
            
            {/* Bouton Créer */}
            <TouchableOpacity 
                style={styles.createButton}
                onPress={() => router.push("/suivi-pepiniere/germination/form")}
            >
                <Text style={styles.createButtonText}>+ Nouveau suivi</Text>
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
                            <Text style={[styles.headerCell, styles.cellDate]}>Date de suivi</Text>
                            <Text style={[styles.headerCell, styles.cellSpecies]}>Espèce</Text>
                            <Text style={[styles.headerCell, styles.cellPlot]}>Parcelle</Text>
                            <Text style={[styles.headerCell, styles.cellQuantity]}>Quantité</Text>
                        </View>

                        {/* Contenu du tableau */}
                        {loading ? (
                            <View style={styles.loadingRow}>
                                <ActivityIndicator size="large" />
                            </View>
                        ) : (
                            <View style={styles.tableBody}>
                                {germinations.map((item) => (
                                    <View key={item.uuid_germination} style={styles.tableRow}>
                                        {/* Colonne Date */}
                                        <View style={[styles.cell, styles.cellDate]}>
                                            <Text style={styles.cellText}>
                                                {formatDatabaseDateToFrench(item.date_germination)}
                                            </Text>
                                        </View>

                                        {/* Colonne Espèce */}
                                        <View style={[styles.cell, styles.cellSpecies]}>
                                            <Text style={styles.cellText} numberOfLines={2}>
                                                {getSpeciesName(item)}
                                            </Text>
                                        </View>

                                        {/* Colonne Parcelle */}
                                        <View style={[styles.cell, styles.cellPlot]}>
                                            <Text style={styles.cellText} numberOfLines={1}>
                                                {item.plotting?.plot?.name || "Inconnue"}
                                            </Text>
                                        </View>

                                        {/* Colonne Quantité */}
                                        <View style={[styles.cell, styles.cellQuantity]}>
                                            <Text style={[styles.cellText, styles.quantityNumber]}>
                                                {item.quantity}
                                            </Text>
                                        </View>
                                    </View>
                                ))}
                                
                                {/* Message si vide */}
                                {germinations.length === 0 && (
                                    <View style={styles.emptyRow}>
                                        <Text style={styles.emptyText}>Aucun suivi enregistré</Text>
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
        minWidth: 700,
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
        textAlign: "center",
    },
    quantityNumber: {
        fontWeight: "600",
        fontSize: 15,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        alignSelf: 'center',
    },
    activeBadge: {
        backgroundColor: "#e8f5e8",
    },
    completedBadge: {
        backgroundColor: "#e8f0f5",
    },
    abandonedBadge: {
        backgroundColor: "#f5e8e8",
    },
    statusText: {
        fontSize: 12,
        fontWeight: "500",
        color: "#333",
    },
    // Largeurs des colonnes
    cellDate: {
        width: 100,
    },
    cellSpecies: {
        width: 150,
    },
    cellPlot: {
        width: 120,
    },
    cellQuantity: {
        width: 80,
        alignItems: "center",
    },
    cellStatus: {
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