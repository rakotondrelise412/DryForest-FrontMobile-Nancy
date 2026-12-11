import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

    /* ── Layout ── */
    container: {
        flex: 1,
        backgroundColor: '#F2EDE6',
        padding: 20,
    },

    /* ── Titres ── */
    mainTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#1a1a18',
        textAlign: 'center',
        marginTop: 10,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 13,
        color: '#6b6b65',
        textAlign: 'center',
        marginBottom: 20,
    },

    /* ── Loader en cours ── */
    loaderBox: {
        alignItems: 'center',
        marginVertical: 12,
        backgroundColor: '#ffffff',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e8e4dc',
    },
    loaderText: {
        marginTop: 10,
        fontSize: 14,
        color: '#2c2c2a',
        textAlign: 'center',
    },
    bold: {
        fontWeight: '600',
        color: '#C36922',
    },
    countText: {
        fontSize: 12,
        color: '#6b6b65',
        marginTop: 4,
    },

    /* ── Bannières succès / erreur ── */
    messageBox: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        borderRadius: 10,
        marginVertical: 10,
        gap: 10,
    },
    successBox: {
        backgroundColor: '#EAF3DE',
        borderWidth: 1,
        borderColor: '#C0DD97',
    },
    successText: {
        color: '#27500A',
        fontWeight: '600',
        flex: 1,
        fontSize: 14,
    },
    errorBox: {
        backgroundColor: '#FCEBEB',
        flexDirection: 'column',
        borderWidth: 1,
        borderColor: '#F7C1C1',
        alignItems: 'center',
        gap: 10,
    },
    errorText: {
        color: '#791F1F',
        textAlign: 'center',
        fontWeight: '500',
        fontSize: 14,
    },

    /* ── Bouton réessayer / forcer ── */
    retryBtn: {
        backgroundColor: '#C36922',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
    },
    retryText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 14,
    },

    /* ── Bouton principal (synchroniser) ── */
    syncBtn: {
        backgroundColor: '#27500A',
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginVertical: 16,
    },
    syncBtnText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 15,
    },
    syncBtnDisabled: {
        backgroundColor: '#b0aea8',
    },

    /* ── Titres de section (⬆️ Envoi / ⬇️ Réception) ── */
    tableTitle: {
        fontSize: 13,
        fontWeight: '600',
        marginTop: 16,
        marginBottom: 8,
        color: '#2c2c2a',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },

    /* ── Conteneur du tableau ── */
    tableContainer: {
        borderWidth: 1,
        borderColor: '#e8e4dc',
        borderRadius: 10,
        overflow: 'hidden',
        backgroundColor: '#ffffff',
    },
    table: {
        backgroundColor: '#ffffff',
    },

    /* ── Lignes du tableau ── */
    tableRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 11,
        paddingHorizontal: 14,
        borderBottomWidth: 0.5,
        borderBottomColor: '#e8e4dc',
        alignItems: 'center',
    },
    tableRowLast: {
        borderBottomWidth: 0,
    },
    entityName: {
        fontSize: 13,
        color: '#2c2c2a',
        fontWeight: '500',
    },
    rowRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    entityCount: {
        color: '#6b6b65',
        fontSize: 12,
        fontWeight: '500',
    },

    /* ── Onglets push / pull ── */
    tabs: {
        flexDirection: 'row',
        borderBottomWidth: 0.5,
        borderBottomColor: '#e8e4dc',
        backgroundColor: '#ffffff',
    },
    tab: {
        flex: 1,
        paddingVertical: 11,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    tabActive: {
        borderBottomColor: '#3B6D11',
    },
    tabText: {
        fontSize: 13,
        color: '#6b6b65',
        fontWeight: '400',
    },
    tabTextActive: {
        color: '#3B6D11',
        fontWeight: '600',
    },

    /* ── Bannière de connexion (header de l'app) ── */
    connectionBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#EAF3DE',
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#C0DD97',
        gap: 10,
    },
    connectionBannerText: {
        fontSize: 13,
        color: '#27500A',
        fontWeight: '500',
        flex: 1,
    },
    connectionBannerBtn: {
        backgroundColor: '#3B6D11',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 6,
    },
    connectionBannerBtnText: {
        color: '#ffffff',
        fontSize: 12,
        fontWeight: '600',
    },

    /* ── État idle (déjà synchronisé) ── */
    idleContainer: {
        alignItems: 'center',
        paddingVertical: 24,
        gap: 10,
    },
    idleIconWrap: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#EAF3DE',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 4,
    },
    idleTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1a1a18',
    },
    idleSubtitle: {
        fontSize: 13,
        color: '#6b6b65',
        textAlign: 'center',
    },

    /* ── Phase banner (push en cours / pull en cours) ── */
    phaseBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 8,
        marginBottom: 12,
    },
    phaseBannerPush: {
        backgroundColor: '#FAEEDA',
        borderWidth: 1,
        borderColor: '#FAC775',
    },
    phaseBannerPull: {
        backgroundColor: '#EAF3DE',
        borderWidth: 1,
        borderColor: '#C0DD97',
    },
    phaseBannerText: {
        fontSize: 13,
        fontWeight: '500',
    },
    phaseBannerTextPush: {
        color: '#633806',
    },
    phaseBannerTextPull: {
        color: '#27500A',
    },
});