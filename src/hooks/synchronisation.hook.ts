import { useState, useCallback, useEffect, useRef } from 'react';
import NetInfo from '@react-native-community/netinfo';
import SyncService, { OnTableSyncProgress } from '@/src/services/synchronization.service';
import { usePathname } from 'expo-router';

export interface SyncReportRow {
    entity: string;
    count: number;
    status: 'pending' | 'syncing' | 'success' | 'error';
    phase: 'push' | 'pull';
}

export type SyncPhase = 'idle' | 'push' | 'pull' | 'done';

export const useSync = () => {
    const pathname = usePathname();

    const [checkingSync, setCheckingSync]   = useState<boolean>(true);
    const [mustSync, setMustSync]           = useState<boolean>(false);
    const [isOnline, setIsOnline]           = useState<boolean>(false);
    const [isFirstSync, setIsFirstSync]     = useState<boolean>(false);
    const [hasPending, setHasPending]       = useState<boolean>(false);

    const [syncing, setSyncing]             = useState<boolean>(false);
    const [syncPhase, setSyncPhase]         = useState<SyncPhase>('idle');
    const [currentEntity, setCurrentEntity] = useState<string>('');
    const [currentCount, setCurrentCount]   = useState<number>(0);

    const [pushReport, setPushReport] = useState<SyncReportRow[]>(
        SyncService.tablesToPush.map(t => ({ entity: t, count: 0, status: 'pending', phase: 'push' }))
    );
    const [pullReport, setPullReport] = useState<SyncReportRow[]>(
        SyncService.tablesToPull.map(t => ({ entity: t, count: 0, status: 'pending', phase: 'pull' }))
    );

    const [error, setError]     = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean>(false);

    const syncDoneRef       = useRef<boolean>(false);
    const hasTriggeredRef   = useRef<boolean>(false);

    const checkSyncRequirements = useCallback(async (): Promise<{
        isOnline: boolean;
        isFirst: boolean;
        hasPending: boolean;
    }> => {
        try {
            const state  = await NetInfo.fetch();
            const online = Boolean(state.isConnected && state.isInternetReachable);
            const isFirst  = await SyncService.isFirst();
            const pending  = await SyncService.hasPendingPush();
            return { isOnline: online, isFirst, hasPending: pending };
        } catch (err) {
            console.error('Erreur vérification sync:', err);
            return { isOnline: false, isFirst: false, hasPending: false };
        }
    }, []);

    // ── Vérification au montage UNIQUEMENT ──
    useEffect(() => {
        const verify = async () => {
            setCheckingSync(true);
            const { isOnline: online, isFirst, hasPending: pending } = await checkSyncRequirements();
            setIsOnline(online);
            setIsFirstSync(isFirst);
            setHasPending(pending);
            setMustSync(online && isFirst);
            setCheckingSync(false);
        };
        verify();
    }, []);

    // ── Reset quand on arrive sur la page sync ──
    useEffect(() => {
        if (pathname.includes('synchronization')) {
            if (!syncing && !success && !error) {
                syncInitialized();
            }
        }
    }, [pathname]);

    // ── Déclenchement auto première utilisation ──
    useEffect(() => {
        if (
            !checkingSync &&
            mustSync &&
            isFirstSync &&
            !syncing &&
            !success &&
            !error &&
            !syncDoneRef.current &&
            !hasTriggeredRef.current
        ) {
            hasTriggeredRef.current = true;
            syncDoneRef.current     = true;
            executeSync(true);
        }
    }, [checkingSync]);

    // ── Charge les counts en attente pour affichage ──
    const loadPendingCounts = useCallback(async () => {
        try {
            const tables = await SyncService.collectUnsyncedData();
            setPushReport(SyncService.tablesToPush.map(table => ({
                entity: table,
                count:  tables[table]?.length ?? 0,
                status: 'pending' as const,
                phase:  'push' as const,
            })));
        } catch (err) {
            console.error('Erreur chargement counts en attente:', err);
        }
    }, []);

    const executeSync = useCallback(async (firstSync: boolean = false) => {
        setSyncing(true);
        setError(null);
        setSuccess(false);

        setPushReport(SyncService.tablesToPush.map(table => ({
            entity: table, count: 0, status: 'pending', phase: 'push',
        })));
        setPullReport(SyncService.tablesToPull.map(table => ({
            entity: table, count: 0, status: 'pending', phase: 'pull',
        })));

        const handlePushProgress: OnTableSyncProgress = (table, count, status) => {
            setCurrentEntity(table);
            setCurrentCount(count);
            setPushReport(prev => prev.map(row =>
                row.entity === table ? { ...row, count, status } : row
            ));
        };

        const handlePullProgress: OnTableSyncProgress = (table, count, status) => {
            setCurrentEntity(table);
            setCurrentCount(count);
            setPullReport(prev => prev.map(row =>
                row.entity === table ? { ...row, count, status } : row
            ));
        };

        try {
            if (!firstSync) {
                setSyncPhase('push');
                await SyncService.syncPush(handlePushProgress);
            } else {
                setPushReport(prev => prev.map(row => ({ ...row, status: 'success' as const })));
            }

            setSyncPhase('pull');
            await SyncService.syncPull(handlePullProgress);

            setSyncPhase('done');
            syncDoneRef.current = true;
            setSuccess(true);
            setMustSync(false);
            setIsFirstSync(false);
            setHasPending(false);
        } catch (err: any) {
            setError(err.message || 'Une erreur est survenue.');
            setSyncPhase('idle');
        } finally {
            setSyncing(false);
        }
    }, []);

    const syncInitialized = useCallback(() => {
        syncDoneRef.current     = false;
        hasTriggeredRef.current = false;
        setMustSync(false);
        setSyncing(false);
        setSyncPhase('idle');
        setCurrentEntity('');
        setCurrentCount(0);
        setPushReport(SyncService.tablesToPush.map(t => ({
            entity: t, count: 0, status: 'pending', phase: 'push',
        })));
        setPullReport(SyncService.tablesToPull.map(t => ({
            entity: t, count: 0, status: 'pending', phase: 'pull',
        })));
        setSuccess(false);
        setError(null);
    }, []);

    return {
        pathname,
        checkingSync,
        mustSync,
        isFirstSync,
        isOnline,
        hasPending,
        syncing,
        syncPhase,
        currentEntity,
        currentCount,
        pushReport,
        pullReport,
        error,
        success,
        executeSync,
        syncInitialized,
        loadPendingCounts,
    };
};