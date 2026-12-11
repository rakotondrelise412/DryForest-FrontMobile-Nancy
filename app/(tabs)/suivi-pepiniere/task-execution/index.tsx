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
import { useTaskExecution } from "@/src/hooks/taskExecution.hook";
import { useFocusEffect } from "@react-navigation/native";
import { formatDatabaseDateToFrench } from "@/src/utils/date";

export default function TaskExecutionListScreen() {
    const router = useRouter();
    const { taskExecutions, loading, loadTaskExecutions } = useTaskExecution();

    useFocusEffect(
        React.useCallback(() => {
            loadTaskExecutions();
        }, [loadTaskExecutions])
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Liste des Tâches Effectuées</Text>
            
            {/* Bouton Créer */}
            <TouchableOpacity 
                style={styles.createButton}
                onPress={() => router.push("/suivi-pepiniere/task-execution/form")}
            >
                <Text style={styles.createButtonText}>+ Saisir les tâches effectuées</Text>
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
                            <Text style={[styles.headerCell, styles.cellTask]}>Tâche</Text>
                            <Text style={[styles.headerCell, styles.cellDescription]}>Description</Text>
                            <Text style={[styles.headerCell, styles.cellQuantity]}>Quantité</Text>
                        </View>

                        {/* Contenu du tableau */}
                        {loading ? (
                            <View style={styles.loadingRow}>
                                <ActivityIndicator size="large" />
                            </View>
                        ) : (
                            <View style={styles.tableBody}>
                                {taskExecutions.map((task) => (
                                    <View key={`${task.date_work_day}-${task.task_name}-${task.description}`} style={styles.tableRow}>
                                        <Text style={[styles.cell, styles.cellDate]}>
                                            {formatDatabaseDateToFrench(task.date_work_day)}
                                        </Text>
                                        <Text style={[styles.cell, styles.cellTask]} numberOfLines={1}>
                                            {task.task_name}
                                        </Text>
                                        <Text style={[styles.cell, styles.cellDescription]} numberOfLines={2}>
                                            {task.description || '-'}
                                        </Text>
                                        <Text style={[styles.cell, styles.cellQuantity, styles.quantityNumber]}>
                                            {task.quantity || '-'}
                                        </Text>
                                    </View>
                                ))}
                                
                                {/* Message si vide */}
                                {taskExecutions.length === 0 && (
                                    <View style={styles.emptyRow}>
                                        <Text style={styles.emptyText}>Aucune tâche enregistrée</Text>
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
    quantityNumber: {
        fontWeight: "600",
        color: "#2E8B57",
    },
    // Largeurs des colonnes
    cellTask: {
        width: 150,
        textAlign: "left",
    },
    cellQuantity: {
        width: 80,
    },
    cellDate: {
        width: 100,
    },
    cellDescription: {
        width: 200,
        textAlign: "left",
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