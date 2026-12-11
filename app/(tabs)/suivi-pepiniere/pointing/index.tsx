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
import { usePointing } from "@/src/hooks/pointing.hook";
import { useFocusEffect } from "@react-navigation/native";
import { formatDatabaseDateToFrench } from "@/src/utils/date";

export default function PointingListScreen() {
    const router = useRouter();
    const { pointings, loading, loadPointings } = usePointing();

    useFocusEffect(
        React.useCallback(() => {
            loadPointings();
        }, [loadPointings])
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Liste des Pointages</Text>
            
            {/* Bouton Créer */}
            <TouchableOpacity 
                style={styles.createButton}
                onPress={() => router.push("/suivi-pepiniere/pointing/form")}
            >
                <Text style={styles.createButtonText}>+ Créer un pointage</Text>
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
                            <Text style={[styles.headerCell, styles.cellDate]}>Date</Text>
                            <Text style={[styles.headerCell, styles.cellLastName]}>Nom</Text>
                            <Text style={[styles.headerCell, styles.cellFirstName]}>Prénom</Text>
                            <Text style={[styles.headerCell, styles.cellTime]}>Heure</Text>
                        </View>

                        {/* Contenu du tableau */}
                        {loading ? (
                            <View style={styles.loadingRow}>
                                <ActivityIndicator size="large" />
                            </View>
                        ) : (
                            <View style={styles.tableBody}>
                                {pointings.map((pointing) => (
                                    <View key={pointing.uuid_pointing} style={styles.tableRow}>
                                        <Text style={[styles.cell, styles.cellDate]}>
                                            {formatDatabaseDateToFrench(pointing.date_work_day)}
                                        </Text>
                                        <Text style={[styles.cell, styles.cellLastName]} numberOfLines={1}>
                                            {pointing.last_name}
                                        </Text>
                                        <Text style={[styles.cell, styles.cellFirstName]} numberOfLines={1}>
                                            {pointing.first_name}
                                        </Text>
                                        <Text style={[styles.cell, styles.cellTime]}>
                                            {pointing.time_pointing}
                                        </Text>
                                    </View>
                                ))}
                                
                                {/* Message si vide */}
                                {pointings.length === 0 && (
                                    <View style={styles.emptyRow}>
                                        <Text style={styles.emptyText}>Aucun pointage enregistré</Text>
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
        minHeight: 60,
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
    // Largeurs des colonnes
    cellDate: {
        width: 100,
    },
    cellLastName: {
        width: 120,
        textAlign: "left",
    },
    cellFirstName: {
        width: 120,
        textAlign: "left",
    },
    cellTime: {
        width: 80,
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