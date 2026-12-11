import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Redirect, useFocusEffect, useRouter } from 'expo-router';
import { formatDateToFrench } from '@/src/utils/date';
import { useNurseryDashbord } from '@/src/hooks/dashboard.hook';
import { useSyncContext } from '@/src/contexts/SyncContext';
import { logAllTables } from '@/src/utils/debudDB';

const DashboardScreen = () => {
    const router = useRouter();
    const { checkingSync, mustSync} = useSyncContext();
    const {
        capacityTotal,
        totalSpeciesType,
        statSpecies,
        totalStatSpecies: total,
        loadCpacityTotal,
        loadTotalSpeciesType,
        loadStatSpecies
    } = useNurseryDashbord();

    useFocusEffect(
        React.useCallback(() => {
            const initialized = async () => {
                await logAllTables();
                await loadCpacityTotal();
                await loadTotalSpeciesType();
                await loadStatSpecies();
            };
            initialized();
        }, [loadCpacityTotal, loadTotalSpeciesType, loadStatSpecies])
    );

    if (checkingSync) {
        return null;
    }

    if (mustSync) {
        return <Redirect href={"/(tabs)/suivi-pepiniere/synchronization" as any} />;
    }

    return (
        <ScrollView style={styles.container}>
            {/* En-tête */}
            <View style={styles.header}>
                <Text style={styles.title}>🌱 Tableau de Bord</Text>
                <Text style={styles.date}>{formatDateToFrench(new Date())}</Text>
            </View>

            {/* Vue d'ensemble */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Vue d&apos;Ensemble</Text>
                <View style={styles.kpiGrid}>
                    <View style={styles.kpiCard}>
                        <Text style={styles.kpiValue}>{capacityTotal?.total_capacity || 0}</Text>
                        <Text style={styles.kpiLabel}>Capacité Définie</Text>
                        <Text style={styles.kpiTrend}>Pots configurés</Text>
                    </View>

                    <View style={styles.kpiCard}>
                        <Text style={styles.kpiValue}>
                            {(totalSpeciesType['Autochtone']?.quantity_total || 0) + (totalSpeciesType['Non-Autochtone']?.quantity_total || 0)}
                        </Text>
                        <Text style={styles.kpiLabel}>Plants Croissance</Text>
                        <Text style={styles.kpiTrend}>Jeunes arbres vivants</Text>
                    </View>

                    <View style={styles.kpiCard}>
                        <Text style={styles.kpiValue}>
                            {totalSpeciesType['Autochtone']?.quantity_total || 0}
                        </Text>
                        <Text style={styles.kpiLabel}>Plants Autochtones</Text>
                        <Text style={styles.kpiTrend}>
                            {totalSpeciesType['Autochtone']?.count_total || 0} espèces
                        </Text>
                    </View>

                    <View style={styles.kpiCard}>
                        <Text style={styles.kpiValue}>
                            {totalSpeciesType['Non-Autochtone']?.quantity_total || 0}
                        </Text>
                        <Text style={styles.kpiLabel}>Plants Non-Autoch.</Text>
                        <Text style={styles.kpiTrend}>
                            {totalSpeciesType['Non-Autochtone']?.count_total || 0} espèces
                        </Text>
                    </View>
                </View>
            </View>

            {/* Statistiques par Espèces */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>📊 Statistiques par Espèce</Text>
                <View style={styles.statsTableContainer}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={true}>
                        <View style={styles.statsTable}>
                            <View style={styles.tableHeader}>
                                <Text style={[styles.tableHeaderText, styles.speciesCol]}>Espèce</Text>
                                <Text style={styles.tableHeaderText}>Semis</Text>
                                <Text style={styles.tableHeaderText}>Germés</Text>
                                <Text style={styles.tableHeaderText}>Non-Germés</Text>
                                <Text style={styles.tableHeaderText}>Taux Germ.</Text>
                                <Text style={styles.tableHeaderText}>Croissance</Text>
                                <Text style={styles.tableHeaderText}>Morts</Text>
                                <Text style={styles.tableHeaderText}>Taux Survie</Text>
                            </View>

                            {(statSpecies && statSpecies.length > 0) && total ? (
                                <>
                                    {statSpecies.map((stat) => (
                                        <View key={stat.id_species} style={styles.tableRow}>
                                            <Text style={[styles.tableCell, styles.speciesCol]}>
                                                {stat.mg_name || stat.fr_name || stat.en_name}
                                            </Text>
                                            <Text style={styles.tableCell}>{stat.qty_plotting}</Text>
                                            <Text style={[styles.tableCell, styles.successText]}>{stat.qty_germ}</Text>
                                            <Text style={styles.tableCell}>{stat.qty_not_germ}</Text>
                                            <Text style={[styles.tableCell, stat.germ_rate >= 75 ? styles.successText : styles.warningText]}>
                                                {stat.germ_rate}%
                                            </Text>
                                            <Text style={styles.tableCell}>{stat.qty_growing}</Text>
                                            <Text style={[styles.tableCell, styles.dangerText]}>{stat.qty_dead}</Text>
                                            <Text style={[styles.tableCell, stat.survival_rate >= 75 ? styles.successText : styles.warningText]}>
                                                {stat.survival_rate}%
                                            </Text>
                                        </View>
                                    ))}

                                    <View style={[styles.tableRow, styles.totalRow]}>
                                        <Text style={[styles.tableCell, styles.speciesCol, styles.totalText]}>TOTAL</Text>
                                        <Text style={[styles.tableCell, styles.totalText]}>{total.plottings}</Text>
                                        <Text style={[styles.tableCell, styles.totalText]}>{total.germs}</Text>
                                        <Text style={[styles.tableCell, styles.totalText]}>{total.not_germs}</Text>
                                        <Text style={[styles.tableCell, styles.totalText]}>{total.germ_rate}%</Text>
                                        <Text style={[styles.tableCell, styles.totalText]}>{total.growings}</Text>
                                        <Text style={[styles.tableCell, styles.totalText]}>{total.deads}</Text>
                                        <Text style={[styles.tableCell, styles.totalText]}>{total.survival_rate}%</Text>
                                    </View>
                                </>
                            ) : (
                                <View style={styles.emptyMessage}>
                                    <Text style={styles.emptyText}>Aucune espèce en pépinière</Text>
                                </View>
                            )}
                        </View>
                    </ScrollView>
                </View>
            </View>

            {/* Actions Rapides */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>🚀 Actions Rapides</Text>
                <View style={styles.actionsGrid}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => router.push('/suivi-pepiniere/pointing/form')}>
                        <Text style={styles.actionIcon}>⏱️</Text>
                        <Text style={styles.actionText}>Pointages</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => router.push('/suivi-pepiniere/plotting/form')}>
                        <Text style={styles.actionIcon}>🌱</Text>
                        <Text style={styles.actionText}>Nouveau Semis</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => router.push('/suivi-pepiniere/incident/form')}>
                        <Text style={styles.actionIcon}>⚠️</Text>
                        <Text style={styles.actionText}>Signaler Incident</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => router.push('/suivi-pepiniere/stock')}>
                        <Text style={styles.actionIcon}>📦</Text>
                        <Text style={styles.actionText}>Voir Stock</Text>
                    </TouchableOpacity>
                </View>
            </View>

        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa', padding: 16 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    title: { fontSize: 24, fontWeight: 'bold', color: '#2d3748' },
    date: { fontSize: 14, color: '#718096' },
    section: { marginBottom: 24 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    sectionTitle: { fontSize: 18, fontWeight: '600', color: '#2d3748', marginBottom: 12 },
    alertCount: { fontSize: 16, color: '#e53e3e', fontWeight: 'bold', backgroundColor: '#fed7d7', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12 },
    kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
    kpiCard: { backgroundColor: 'white', padding: 16, borderRadius: 12, alignItems: 'center', minWidth: '47%', marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 3, elevation: 2 },
    kpiValue: { fontSize: 20, fontWeight: 'bold', color: '#2d3748' },
    kpiLabel: { fontSize: 12, color: '#718096', marginTop: 4, textAlign: 'center' },
    kpiTrend: { fontSize: 10, color: '#48bb78', marginTop: 4, textAlign: 'center' },
    statsTableContainer: { backgroundColor: 'white', borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 3, elevation: 2, maxHeight: 400 },
    statsTable: { minWidth: 800 },
    emptyMessage: { padding: 40, alignItems: 'center', justifyContent: 'center' },
    emptyText: { fontSize: 16, color: '#718096', fontStyle: 'italic' },
    speciesCol: { flex: 1.5, textAlign: 'left', fontSize: 11, minWidth: 120 },
    tableHeaderText: { flex: 1, fontWeight: '600', color: '#2d3748', fontSize: 10, textAlign: 'center', minWidth: 80 },
    tableCell: { flex: 1, fontSize: 10, color: '#4a5568', textAlign: 'center', minWidth: 80 },
    tableHeader: { flexDirection: 'row', backgroundColor: '#edf2f7', paddingVertical: 12, paddingHorizontal: 8 },
    tableRow: { flexDirection: 'row', paddingVertical: 10, paddingHorizontal: 8, borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
    successText: { color: '#48bb78', fontWeight: '600' },
    warningText: { color: '#ed8936', fontWeight: '600' },
    dangerText: { color: '#e53e3e', fontWeight: '600' },
    actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
    actionButton: { backgroundColor: 'white', padding: 16, borderRadius: 12, minWidth: '47%', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 3, elevation: 2, borderWidth: 1, borderColor: '#e2e8f0' },
    actionIcon: { fontSize: 24, marginBottom: 8 },
    actionText: { color: '#2d3748', fontWeight: '600', fontSize: 12, textAlign: 'center' },
    totalRow: { backgroundColor: '#edf2f7', borderTopWidth: 2, borderTopColor: '#cbd5e0' },
    totalText: { fontWeight: 'bold', color: '#2d3748' },
});

export default DashboardScreen;