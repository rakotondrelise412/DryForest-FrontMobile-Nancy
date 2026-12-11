import { v4 as uuidv4 } from "uuid";
import * as ImagePicker from 'expo-image-picker';
import { Alert, Platform } from 'react-native';

import * as FileSystemLegacy from 'expo-file-system/legacy';

export const ImagePickerService = {
    generateFileName(): string {
        return `${uuidv4()}.jpg`;
    },

    getDocumentDirectory(): string {
        return FileSystemLegacy.documentDirectory || FileSystemLegacy.cacheDirectory || "";
    },

    async saveImageLocally(srcUri: string): Promise<string> {
        const DOC_DIR = this.getDocumentDirectory();
        
        if (!DOC_DIR) {
            console.warn("Aucun répertoire disponible — on utilise l'URI d'origine");
            return srcUri;
        }

        const fileName = this.generateFileName();
        const destUri = DOC_DIR + fileName;

        try {
            await FileSystemLegacy.copyAsync({ from: srcUri, to: destUri });
            console.log('✅ Image sauvegardée:', destUri);
            return destUri;
        } catch (copyErr) {
            console.warn("Erreur sauvegarde image, utilisation URI original:", copyErr);
            return srcUri;
        }
    },

    async deleteImage(fileUri: string): Promise<boolean> {
        try {
            await FileSystemLegacy.deleteAsync(fileUri, { idempotent: true });
            console.log('🗑️ Fichier image supprimé:', fileUri);
            return true;
        } catch (error) {
            console.warn('⚠️ Impossible de supprimer le fichier:', error);
            return false;
        }
    },

    async fileExists(fileUri: string): Promise<boolean> {
        try {
            const fileInfo = await FileSystemLegacy.getInfoAsync(fileUri);
            return fileInfo.exists;
        } catch (error) {
            console.error('Erreur vérification fichier:', error);
            return false;
        }
    },

    async getImageUriFromFileName(fileName: string): Promise<string | null> {
        try {
            const DOC_DIR = this.getDocumentDirectory();
            if (!DOC_DIR || !fileName) return null;

            const fileUri = DOC_DIR + fileName;
            const exists = await this.fileExists(fileUri);
            
            return exists ? fileUri : null;
        } catch (error) {
            console.error('Erreur getImageUriFromFileName:', error);
            return null;
        }
    },

    async deleteAllImages(): Promise<void> {
        try {
            const DOC_DIR = this.getDocumentDirectory();
            if (!DOC_DIR) return;

            console.log('🗑️ Nettoyage de toutes les images...');
            
            try {
                const files = await FileSystemLegacy.readDirectoryAsync(DOC_DIR);
                const imageFiles = files.filter(file => 
                    file.match(/\.(jpg|jpeg|png)$/i)
                );

                console.log(`📁 ${imageFiles.length} images à supprimer`);

                for (const file of imageFiles) {
                    const fileUri = DOC_DIR + file;
                    await this.deleteImage(fileUri);
                }

                console.log('🎉 Nettoyage des images terminé');
            } catch (dirError) {
                console.warn('Impossible de lire le répertoire:', dirError);
            }
        } catch (error) {
            console.error('❌ Erreur nettoyage images:', error);
        }
    },

    async listAllImages(): Promise<string[]> {
        try {
            const DOC_DIR = this.getDocumentDirectory();
            if (!DOC_DIR) return [];

            const files = await FileSystemLegacy.readDirectoryAsync(DOC_DIR);
            return files.filter(file => 
                file.match(/\.(jpg|jpeg|png)$/i)
            );
        } catch (error) {
            console.error('Erreur listAllImages:', error);
            return [];
        }
    },

    async verifyPermissions(): Promise<boolean> {
        try {
            console.log('🔐 Vérification des permissions image...');

            const cameraResult = await ImagePicker.getCameraPermissionsAsync();
            if (!cameraResult.granted) {
                const { status } = await ImagePicker.requestCameraPermissionsAsync();
                if (status !== 'granted') {
                    Alert.alert(
                        'Permission caméra requise', 
                        'L\'application a besoin d\'accéder à votre caméra pour prendre des photos.'
                    );
                    return false;
                }
            }

            if (Platform.OS === 'ios') {
                const galleryResult = await ImagePicker.getMediaLibraryPermissionsAsync();
                if (!galleryResult.granted) {
                    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
                    if (status !== 'granted') {
                        Alert.alert(
                            'Permission galerie requise',
                            'L\'application a besoin d\'accéder à vos photos pour sélectionner des images.'
                        );
                        return false;
                    }
                }
            }

            return true;
        } catch (error) {
            console.error('Erreur vérification permissions:', error);
            Alert.alert('Erreur', 'Impossible de vérifier les permissions');
            return false;
        }
    }
}