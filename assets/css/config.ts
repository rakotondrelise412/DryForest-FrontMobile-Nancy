import { StyleSheet } from "react-native";

export default StyleSheet.create({
    bg: { flex: 1, backgroundColor: "#8e4f3f" },
    overlay: { flex: 1, padding: 20, justifyContent: 'center' },
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#8e4f3f' },
    loadingText: { color: '#fff', marginTop: 10 },
    welcome1: { color: "#fff", fontSize: 36, fontWeight: "900", textAlign: 'center', letterSpacing: 2 },
    welcome2: { color: "#fff", fontSize: 18, textAlign: 'center', marginBottom: 40, opacity: 0.8 },
    card: { backgroundColor: '#fff', borderRadius: 25, padding: 25, elevation: 10 },
    label: { fontWeight: '800', color: '#8e4f3f', marginBottom: 8, fontSize: 14 },
    pickerWrapper: { backgroundColor: '#f5f5f5', borderRadius: 12, borderWidth: 1, borderColor: '#eee', marginBottom: 10 },
    btn: { backgroundColor: "#C36922", paddingVertical: 15, borderRadius: 30, marginTop: 25, alignItems: 'center' },
    btnText: { color: "#fff", fontWeight: "900", fontSize: 15 },
});