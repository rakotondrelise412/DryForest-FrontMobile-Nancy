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
import { useSpecies } from "@/src/hooks/species.hook";
import { useFocusEffect } from "@react-navigation/native";
import { Species } from "@/src/types/entities/species.entity";

export default function StockListScreen() {
    const router = useRouter();
    const { species: stocks, loading, loadSpeciesWithStock: loadStock } = useSpecies();

    useFocusEffect(
        React.useCallback(() => {
            loadStock();
        }, [loadStock])
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Stock de Graines</Text>
            
            {/* Bouton Ajouter */}
            <TouchableOpacity 
                style={styles.createButton}
                onPress={() => router.push("/suivi-pepiniere/stock/form")}
            >
                <Text style={styles.createButtonText}>+ Ajouter un mouvement</Text>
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
                            <Text style={[styles.headerCell, styles.cellName]}>Nom de l&apos;espèce</Text>
                            <Text style={[styles.headerCell, styles.cellScientific]}>Nom scientifique</Text>
                            <Text style={[styles.headerCell, styles.cellStock]}>Stock disponible</Text>
                        </View>

                        {/* Contenu du tableau */}
                        {loading ? (
                            <View style={styles.loadingRow}>
                                <ActivityIndicator size="large" />
                            </View>
                        ) : (
                            <View style={styles.tableBody}>
                                {stocks.map((item: Species) => (
                                    <View key={item.id_species} style={styles.tableRow}>
                                        {/* Colonne Nom */}
                                        <View style={[styles.cell, styles.cellName]}>
                                            <Text style={styles.cellText} numberOfLines={2}>
                                                {item.mg_name || item.fr_name || item.en_name}
                                            </Text>
                                        </View>

                                        {/* Colonne Nom scientifique */}
                                        <View style={[styles.cell, styles.cellScientific]}>
                                            <Text style={styles.cellText} numberOfLines={2}>
                                                {item.scientific_name || "Non spécifié"}
                                            </Text>
                                        </View>

                                        {/* Colonne Stock */}
                                        <View style={[styles.cell, styles.cellStock]}>
                                            <Text style={[
                                                styles.cellText, 
                                                styles.stockNumber,
                                                item.stock_quantity && item.stock_quantity > 50 ? styles.highStock : 
                                                item.stock_quantity && item.stock_quantity > 10 ? styles.mediumStock : 
                                                styles.lowStock
                                            ]}>
                                                {item.stock_quantity}
                                            </Text>
                                        </View>
                                    </View>
                                ))}
                                
                                {/* Message si vide */}
                                {stocks.length === 0 && (
                                    <View style={styles.emptyRow}>
                                        <Text style={styles.emptyText}>Aucun stock disponible</Text>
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
        minWidth: 600,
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
    stockNumber: {
        fontWeight: "700",
        fontSize: 16,
    },
    highStock: {
        color: "#2E8B57", // Vert pour stock élevé
    },
    mediumStock: {
        color: "#FF8C00", // Orange pour stock moyen
    },
    lowStock: {
        color: "#DC143C", // Rouge pour stock faible
    },
    // Largeurs des colonnes
    cellName: {
        width: 150,
    },
    cellScientific: {
        width: 180,
    },
    cellStock: {
        width: 120,
        alignItems: "center",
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