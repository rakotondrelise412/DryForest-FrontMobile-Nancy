import React, { createContext, useContext } from 'react';
import { useSync } from '@/src/hooks/synchronisation.hook';

const SyncContext = createContext<ReturnType<typeof useSync> | null>(null);

export const SyncProvider = ({ children }: { children: React.ReactNode }) => {
    const sync = useSync();
    return <SyncContext.Provider value={sync}>{children}</SyncContext.Provider>;
};

export const useSyncContext = () => {
    const ctx = useContext(SyncContext);
    if (!ctx) throw new Error('useSyncContext doit être utilisé dans SyncProvider');
    return ctx;
};