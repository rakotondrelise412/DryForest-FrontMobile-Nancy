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
import { usePlot } from "@/src/hooks/plot.hook";
import { useFocusEffect } from "@react-navigation/native";

export default function PlotListScreen() {
    const router = useRouter();
    const { plotCapacities: plots, loading, loadPlotsWithCapacity: loadPlots } = usePlot();

    useFocusEffect(
        React.useCallback(() => {
            loadPlots();
        }, [loadPlots])
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Liste des Parcelles</Text>
            
            {/* Bouton Créer */}
            <TouchableOpacity 
                style={styles.createButton}
                onPress={() => router.push("/suivi-pepiniere/plot/form")}
            >
                <Text style={styles.createButtonText}>+ Créer une parcelle</Text>
            </TouchableOpacity>

            {/* Tableau avec hauteur EXACTE du contenu */}
            <View style={styles.tableOuterContainer}>
                <ScrollView 
                    horizontal={true}
                    showsHorizontalScrollIndicator={true}
                >
                    <View style={styles.table}>
                        {/* En-tête du tableau */}
                        <View style={styles.tableHeader}>
                            <Text style={[styles.headerCell, styles.cellName]}>Nom</Text>
                            <Text style={[styles.headerCell, styles.cellDimensions]}>Dimensions</Text>
                            <Text style={[styles.headerCell, styles.cellCapacity]}>Capacité totale</Text>
                            <Text style={[styles.headerCell, styles.cellCapacity]}>Capacité Utilisée</Text>
                            <Text style={[styles.headerCell, styles.cellCapacity]}>Capacité Libre</Text>
                            <Text style={[styles.headerCell, styles.cellAction]}>Action</Text>
                        </View>

                        {/* Contenu du tableau */}
                        {loading ? (
                            <View style={styles.loadingRow}>
                                <ActivityIndicator size="large" />
                            </View>
                        ) : (
                            <View style={styles.tableBody}>
                                {plots.map((item) => (
                                    <View key={item.uuid_plot} style={styles.tableRow}>
                                        <Text style={[styles.cell, styles.cellName]} numberOfLines={1}>
                                            {item.name}
                                        </Text>
                                        <Text style={[styles.cell, styles.cellDimensions]}>
                                            {item.width}m x {item.length}m
                                        </Text>
                                        <Text style={[styles.cell, styles.cellCapacity, styles.capacityNumber]}>
                                            {item.capacity}
                                        </Text>
                                        <Text style={[styles.cell, styles.cellCapacity, styles.capacityNumber]}>
                                            {item.used_capacity}
                                        </Text>
                                        <Text style={[styles.cell, styles.cellCapacity, styles.capacityNumber, styles.freeCapacity]}>
                                            {item.free_capacity}
                                        </Text>
                                        <View style={[styles.cell, styles.cellAction]}>
                                            <TouchableOpacity 
                                                style={styles.actionButton}
                                                onPress={() => router.push({
                                                    pathname: "/suivi-pepiniere/plot/capacityForm",
                                                    params: { uuidPlot: item.uuid_plot }
                                                })}
                                            >
                                                <Text style={styles.actionButtonText}>📊</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                ))}
                                
                                {/* Message si vide */}
                                {plots.length === 0 && (
                                    <View style={styles.emptyRow}>
                                        <Text style={styles.emptyText}>Aucune parcelle créée</Text>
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
        // AUCUNE hauteur fixe - s'adapte au contenu
    },
    table: {
        minWidth: 650,
        // La hauteur est déterminée par le contenu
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
        fontSize: 14,
        color: "#333",
        textAlign: "center",
    },
    capacityNumber: {
        fontWeight: "600",
    },
    freeCapacity: {
        color: "#2E8B57",
        fontWeight: "700",
    },
    // Largeurs des colonnes
    cellName: {
        width: 140,
        textAlign: "left",
    },
    cellDimensions: {
        width: 100,
    },
    cellCapacity: {
        width: 90,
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
    },
});