import React, { useCallback, useState } from 'react';
import {
    View, Text, ActivityIndicator,
    ScrollView, TouchableOpacity
} from 'react-native';
import { useSyncContext } from '@/src/contexts/SyncContext';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '@/assets/css/sync';

type ActiveTab = 'push' | 'pull';

export default function SynchronizationPage() {
    const {
        executeSync,
        syncing,
        syncPhase,
        currentEntity,
        currentCount,
        pushReport,
        pullReport,
        error,
        success,
        isFirstSync,
        hasPending,
        isOnline,
        checkingSync,
        syncInitialized,
        loadPendingCounts,
    } = useSyncContext();

    const [activeTab, setActiveTab] = useState<ActiveTab>('push'); 

    useFocusEffect(
        useCallback(() => {
            if (!syncing) {
                syncInitialized();
                loadPendingCounts();
            }
        }, [syncing, syncInitialized, loadPendingCounts])
    );

    if (checkingSync) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#C36922" />
                <Text style={[styles.subtitle, { textAlign: 'center', marginTop: 10 }]}>
                    Vérification en cours...
                </Text>
            </View>
        );
    }

    const phaseLabel = syncPhase === 'push'
        ? 'Envoi des données locales...'
        : syncPhase === 'pull'
            ? 'Réception des données serveur...'
            : 'Préparation...';

    const phaseIcon: any = syncPhase === 'push'
        ? 'cloud-upload-outline'
        : 'cloud-download-outline';

    const pendingTables = pushReport.filter(r => r.count > 0);

    return (
        <View style={styles.container}>
            <Text style={styles.mainTitle}>Synchronisation</Text>
            <Text style={styles.subtitle}>Pépinière Dry Forest</Text>

            {/* ── Hors ligne ── */}
            {!isOnline && !syncing && !success && (
                <View style={[styles.messageBox, styles.errorBox]}>
                    <Ionicons name="wifi-outline" size={22} color="#791F1F" />
                    <Text style={styles.errorText}>
                        Pas de connexion internet.{'\n'}Connectez-vous pour synchroniser.
                    </Text>
                </View>
            )}

            {/* ── Résumé données en attente (avant sync) ── */}
            {!syncing && !success && !error && hasPending && pendingTables.length > 0 && (
                <View style={pendingStyles.box}>
                    <Text style={pendingStyles.title}>Données locales en attente :</Text>
                    {pendingTables.map(row => (
                        <View key={row.entity} style={pendingStyles.row}>
                            <Text style={pendingStyles.entity}>{row.entity}</Text>
                            <Text style={pendingStyles.count}>{row.count} ligne(s)</Text>
                        </View>
                    ))}
                </View>
            )}

            {/* ── Bouton sync manuel ── */}
            {!syncing && !success && !error && isOnline && !isFirstSync && (
                <View style={styles.idleContainer}>
                    <View style={styles.idleIconWrap}>
                        <Ionicons
                            name={hasPending ? 'sync-outline' : 'checkmark-circle-outline'}
                            size={28}
                            color={hasPending ? '#C36922' : '#3B6D11'}
                        />
                    </View>
                    <Text style={styles.idleTitle}>
                        {hasPending ? 'Données en attente d\'envoi' : 'Tout est à jour'}
                    </Text>
                    <TouchableOpacity
                        style={[styles.syncBtn, !isOnline && styles.syncBtnDisabled]}
                        onPress={() => executeSync(false)}
                        disabled={!isOnline}>
                        <Text style={styles.syncBtnText}>
                            {hasPending ? 'Synchroniser maintenant' : 'Forcer une synchronisation'}
                        </Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* ── En cours ── */}
            {syncing && (
                <View style={styles.loaderBox}>
                    <ActivityIndicator size="large" color="#C36922" />
                    <View style={[styles.phaseBanner,
                        syncPhase === 'push' ? styles.phaseBannerPush : styles.phaseBannerPull]}>
                        <Ionicons
                            name={phaseIcon}
                            size={15}
                            color={syncPhase === 'push' ? '#633806' : '#27500A'}
                        />
                        <Text style={[styles.phaseBannerText,
                            syncPhase === 'push' ? styles.phaseBannerTextPush : styles.phaseBannerTextPull]}>
                            {phaseLabel}
                        </Text>
                    </View>
                    <Text style={styles.loaderText}>
                        Table : <Text style={styles.bold}>{currentEntity || '...'}</Text>
                    </Text>
                    <Text style={styles.countText}>{currentCount} ligne(s)</Text>
                </View>
            )}

            {/* ── Succès ── */}
            {success && (
                <View style={[styles.messageBox, styles.successBox]}>
                    <Ionicons name="checkmark-circle" size={22} color="#27500A" />
                    <Text style={styles.successText}>Synchronisation terminée avec succès !</Text>
                </View>
            )}

            {/* ── Erreur ── */}
            {error && (
                <View style={[styles.messageBox, styles.errorBox]}>
                    <Ionicons name="alert-circle" size={22} color="#791F1F" />
                    <Text style={styles.errorText}>{error}</Text>
                    <TouchableOpacity style={styles.retryBtn} onPress={() => executeSync(false)}>
                        <Text style={styles.retryText}>Réessayer</Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* ── Rapport en onglets ── */}
            {(syncing || success || error || pushReport.some(r => r.status !== 'pending' || r.count > 0)) && (
                <ScrollView style={{ flex: 1, marginTop: 12 }} showsVerticalScrollIndicator={false}>

                    <View style={styles.tabs}>
                        <TouchableOpacity
                            style={[styles.tab, activeTab === 'push' && styles.tabActive]}
                            onPress={() => setActiveTab('push')}>
                            <Text style={[styles.tabText, activeTab === 'push' && styles.tabTextActive]}>
                                ⬆️ Envoi
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tab, activeTab === 'pull' && styles.tabActive]}
                            onPress={() => setActiveTab('pull')}>
                            <Text style={[styles.tabText, activeTab === 'pull' && styles.tabTextActive]}>
                                ⬇️ Réception
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.tableContainer}>
                        <View style={styles.table}>
                            {(activeTab === 'push' ? pushReport : pullReport).map((row, index, arr) => (
                                <View
                                    key={`${row.phase}-${row.entity}`}
                                    style={[
                                        styles.tableRow,
                                        index === arr.length - 1 && styles.tableRowLast,
                                    ]}>
                                    <Text style={styles.entityName}>{row.entity}</Text>
                                    <View style={styles.rowRight}>
                                        <Text style={styles.entityCount}>{row.count} lignes</Text>
                                        {row.status === 'success' && (
                                            <Ionicons name="checkmark-circle" size={18} color="#3B6D11" />
                                        )}
                                        {row.status === 'syncing' && (
                                            <ActivityIndicator size="small" color="#C36922" />
                                        )}
                                        {row.status === 'pending' && (
                                            <Ionicons name="hourglass-outline" size={16} color="#b0aea8" />
                                        )}
                                        {row.status === 'error' && (
                                            <Ionicons name="close-circle" size={18} color="#A32D2D" />
                                        )}
                                    </View>
                                </View>
                            ))}
                        </View>
                    </View>

                </ScrollView>
            )}
        </View>
    );
}

const pendingStyles = {
    box: {
        backgroundColor: '#FAEEDA',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#FAC775',
        padding: 14,
        marginBottom: 12,
    },
    title: {
        fontSize: 13,
        fontWeight: '600' as const,
        color: '#633806',
        marginBottom: 8,
    },
    row: {
        flexDirection: 'row' as const,
        justifyContent: 'space-between' as const,
        paddingVertical: 5,
        borderBottomWidth: 0.5,
        borderBottomColor: '#FAC775',
    },
    entity: {
        fontSize: 13,
        color: '#633806',
    },
    count: {
        fontSize: 13,
        fontWeight: '500' as const,
        color: '#633806',
    },
};