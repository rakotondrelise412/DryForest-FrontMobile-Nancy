import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";

export async function exportDatabase() {
    try {
        const dbUri = FileSystem.Paths.document + "SQLite/dryforest.db";
        console.log("DB PATH =", dbUri);

        await Sharing.shareAsync(dbUri);
        console.log("Export réussi !");
    } catch (e) {
        console.log("Erreur export:", e);
    }
}

