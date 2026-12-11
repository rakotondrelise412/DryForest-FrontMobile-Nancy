import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Button,
  Image,
  Modal,
  TextInput,
  ScrollView,
  ActivityIndicator
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useObservation } from "@/src/hooks/nurseryObservation.hook";
import { TypeObservation } from "@/src/types/entities/nurseryObservation.entity";
import { useTypeObservation } from "@/src/hooks/nurseryTypeObservation.hook";
import { styles } from "@/assets/css/observation";
import { CustomPicker } from "@/app/components/custom-picker";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";

const ObservationFormScreen: React.FC = () => {
  const { types, loading: loadingTypes, loadTypes } = useTypeObservation();
  
  const {
    dateTime,
    description,
    getImageUri,
    idType,
    submitting,
    error,
    success,
    createObservation,
    handleDateTimeChange: handleDateTime,
    handleDescription,
    handleIdType,
    observationInitialized,
    openDateTimePicker,
    dateTimePickerMode,
    showDateTimePicker,
    formattedDateTime,
    isLoading: imageLoading,
    takePhoto,
    removeImage,
    isFormValid,
  } = useObservation();
  
  useFocusEffect(
    React.useCallback(() => {
      let isActive = true;
  
      const initializeData = async (): Promise<void> => {
        try {
          observationInitialized();
          if (!isActive) return;
          
          await loadTypes();
          
        } catch (error) {
          if (isActive) {
            console.error('❌ Erreur SQLite dans useFocusEffect:', error);
          }
        }
      };
  
      initializeData();
  
      return () => { isActive = false; };
    }, [observationInitialized, loadTypes])
  );    

  const [showImageOptions, setShowImageOptions] = React.useState(false);
  const image = getImageUri();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Nouvelle Observation</Text>
      <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => router.push("/suivi-pepiniere/observation")}
      >
          <Text style={styles.actionButtonText}>Voir la liste</Text>
      </TouchableOpacity>

      {error ? <Text style={styles.errorText}>❌ {error}</Text> : null}
      {success ? <Text style={styles.successText}>✅ {success}</Text> : null}

      {/* Date et Heure */}
      <Text style={styles.label}>Date et heure de l&apos;observation</Text>
      <TouchableOpacity
        style={styles.input}
        onPress={openDateTimePicker}
        activeOpacity={0.8}
      >
        <Text style={styles.inputText}>{formattedDateTime || "Sélectionner la date et l'heure"}</Text>
      </TouchableOpacity>
      {showDateTimePicker && (
        <DateTimePicker
          value={dateTime ?? new Date()}
          mode={dateTimePickerMode}
          display="default"
          onChange={handleDateTime}
        />
      )}

      {/* Type d'observation */}
      <Text style={[styles.label, { marginTop: 16 }]}>Type d&apos;observation</Text>
      <View style={styles.pickerWrapper}>
        {loadingTypes ? (
          <ActivityIndicator />
        ) : (
          <CustomPicker
            items={types}
            selectedValue={idType}
            onValueChange={(val) => {
              if (val === -1) {
                handleIdType(null as unknown as number);
              } else {
                handleIdType(Number(val));
              }
            }}
            placeholder="-- Sélectionner le type --"
            keyExtractor={(item: TypeObservation) => item.id_nursery_type_observation}
            labelExtractor={(item: TypeObservation) => `${item.name}`}
          />
        )}
      </View>

      {/* Description */}
      <Text style={[styles.label, { marginTop: 16 }]}>Description de l&apos;observation</Text>
      <TextInput
        style={[styles.textInput, styles.textArea]}
        value={description || ""}
        onChangeText={handleDescription}
        placeholder="Décrivez votre observation en détail..."
        placeholderTextColor="#999"
        multiline={true}
        numberOfLines={6}
        textAlignVertical="top"
      />

      {/* Image (optionnel) */}
      <Text style={[styles.label, { marginTop: 16 }]}>Photo (optionnel)</Text>
      {imageLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Chargement de l&apos;image...</Text>
        </View>
      ) : image ? (
        <View style={styles.imagePreviewContainer}>
          <Image 
            source={{ uri: image }} 
            style={styles.imagePreview}
            resizeMode="cover"
          />
          <View style={styles.imageActions}>
            <TouchableOpacity 
              style={styles.imageActionButton}
              onPress={() => setShowImageOptions(true)}
            >
              <Text style={styles.imageActionText}>🔄 Changer</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.imageActionButton, styles.removeButton]}
              onPress={removeImage}
            >
              <Text style={styles.imageActionText}>🗑️ Supprimer</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <TouchableOpacity 
          style={styles.imageButton}
          onPress={() => setShowImageOptions(true)}
          disabled={imageLoading}
        >
          <Text style={styles.imageButtonText}>
            {imageLoading ? '⏳ Chargement...' : '📸 Ajouter une photo'}
          </Text>
        </TouchableOpacity>
      )}

      <Modal
        visible={showImageOptions}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowImageOptions(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Ajouter une photo</Text>
            
            <TouchableOpacity
              style={styles.modalOption}
              onPress={async () => {
                await takePhoto();
                setShowImageOptions(false);
              }}
            >
              <Text style={styles.modalOptionText}>📷 Prendre une photo</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.modalOption, styles.cancelOption]}
              onPress={() => setShowImageOptions(false)}
            >
              <Text style={styles.cancelOptionText}>Annuler</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Submit */}
      <View style={styles.submitContainer}>
        <Button
          title={submitting ? "Enregistrement..." : "Enregistrer l'observation"}
          onPress={createObservation}
          disabled={!isFormValid || submitting}
        />
      </View>
    </ScrollView>
  );
};

export default ObservationFormScreen;