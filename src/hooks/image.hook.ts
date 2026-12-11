import React, { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';
import { ImagePickerResult } from '../types/dto/imagePicker.dto';
import { ImagePickerService } from '../services/imagePicker.service';

export const useImagePicker = () => {
    const [image, setImage] = useState<ImagePickerResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const takePhoto = async (): Promise<void> => {
        try {
            setIsLoading(true);
            console.log('📸 Début prise de photo...');

            const hasPermission = await ImagePickerService.verifyPermissions();
            if (!hasPermission) return;

            const result = await ImagePicker.launchCameraAsync({
                allowsEditing: true,
                aspect: [4, 3],
                quality: 0.7,
                base64: true,
            });

            if (!result.canceled && result.assets?.[0]) {
                const asset = result.assets[0];
                
                const DOC_DIR = ImagePickerService.getDocumentDirectory();
                console.log('📁 Répertoire documentDirectory:', DOC_DIR);
                
                const savedUri = await ImagePickerService.saveImageLocally(asset.uri);
                const fileName = savedUri.split('/').pop() || ImagePickerService.generateFileName();

                const imageResult: ImagePickerResult = {
                    uri: savedUri,
                    base64: asset.base64 || null,
                    fileName: fileName,
                    fileSize: asset.fileSize,
                };
                
                setImage(imageResult);
                console.log('✅ Photo prise et sauvegardée:', savedUri);
                
                const exists = await ImagePickerService.fileExists(savedUri);
                console.log('📊 Fichier existe après sauvegarde:', exists);
            }
        } catch (error) {
            console.error('❌ Erreur prise de photo:', error);
            Alert.alert('Erreur', 'Impossible de prendre la photo');
        } finally {
            setIsLoading(false);
        }
    };

    const pickImage = async (): Promise<void> => {
        try {
            setIsLoading(true);
            console.log('🖼️ Début sélection image...');

            const hasPermission = await ImagePickerService.verifyPermissions();
            if (!hasPermission) return;

            const result = await ImagePicker.launchImageLibraryAsync({
                allowsEditing: true,
                aspect: [4, 3],
                quality: 0.7,
                base64: true,
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
            });

            if (!result.canceled && result.assets?.[0]) {
                const asset = result.assets[0];
                const savedUri = await ImagePickerService.saveImageLocally(asset.uri);
                const fileName = savedUri.split('/').pop() || ImagePickerService.generateFileName();

                const imageResult: ImagePickerResult = {
                    uri: savedUri,
                    base64: asset.base64 || null,
                    fileName: fileName,
                    fileSize: asset.fileSize,
                };
                
                setImage(imageResult);
                console.log('✅ Image sélectionnée et sauvegardée:', savedUri);
            }
        } catch (error) {
            console.error('❌ Erreur sélection image:', error);
            Alert.alert('Erreur', 'Impossible de sélectionner l\'image');
        } finally {
            setIsLoading(false);
        }
    };

    const removeImage = async (): Promise<void> => {
        console.log('🔄 Début suppression image...');
        
        if (image?.uri) {
            try {
                const existsBefore = await ImagePickerService.fileExists(image.uri);
                console.log('📊 Fichier existe avant suppression:', existsBefore);
                
                if (existsBefore) {
                    const success = await ImagePickerService.deleteImage(image.uri);
                    console.log('✅ Résultat suppression:', success);
                    
                    if (success) {
                        const existsAfter = await ImagePickerService.fileExists(image.uri);
                        console.log('📊 Fichier existe après suppression:', existsAfter);
                    }
                }
            } catch (error) {
                console.warn('⚠️ Erreur suppression:', error);
            }
        }
        
        setImage(null);
    };

    const loadImageFromFileName = async (fileName: string): Promise<void> => {
        try {
            if (!fileName) return;
            
            const imageUri = await ImagePickerService.getImageUriFromFileName(fileName);
            
            if (imageUri) {
                const imageResult: ImagePickerResult = {
                    uri: imageUri,
                    base64: null,
                    fileName: fileName,
                    fileSize: undefined,
                };
                setImage(imageResult);
                console.log('✅ Image chargée depuis fichier:', fileName);
            } else {
                console.warn('⚠️ Image non trouvée:', fileName);
                setImage(null);
            }
        } catch (error) {
            console.error('❌ Erreur chargement image:', error);
            setImage(null);
        }
    };

    const resetImage = (): void => {
        setImage(null);
        setIsLoading(false);
    };

    const getImageUri = (): string | null => image?.uri || null;
    const getImageFileName = (): string | null => image?.fileName || null;
    const getImageBase64 = (): string | null => image?.base64 || null;

    return {
        image,
        isLoading,
        takePhoto,
        pickImage,
        removeImage,
        resetImage,
        loadImageFromFileName,
        getImageUri,
        getImageFileName,
        getImageBase64,
        hasImage: () => image !== null,
    };
};