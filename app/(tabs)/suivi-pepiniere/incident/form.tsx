import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Button,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Image,
  Modal
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useIncident } from "@/src/hooks/nurseryIncident.hook";
import { TypeIncident } from "@/src/types/entities/nurseryIncident.entity";
import { useTypeIncident } from "@/src/hooks/nurseryTypeIncident.hook";
import { useSeverity } from "@/src/hooks/severity.hook";
import { Severity } from "@/src/types/entities/severity.entity";
import { styles } from "@/assets/css/incident";
import { CustomPicker } from "@/app/components/custom-picker";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";

const IncidentFormScreen: React.FC = () => {
  const { types, loading: loadingTypes, loadTypes } = useTypeIncident();
  const { severities, loading: loadingSeverities, loadSeverities } = useSeverity();

  const {
    dateTime,
    description,
    getImageUri,
    idSeverity,
    idType,
    submitting,
    error,
    success,
    createIncident,
    handleDateTimeChange: handleDateTime,
    handleDescription,
    handleIdSeverity,
    handleIdType,
    incidentInitialized,
    openDateTimePicker,
    showDateTimePicker,
    dateTimePickerMode,
    formattedDateTime,
    isLoading: imageLoading,
    takePhoto,
    removeImage,
    isFormValid
  } = useIncident();
  
  useFocusEffect(
    React.useCallback(() => {
      let isActive = true;
  
      const initializeData = async (): Promise<void> => {
        try {
          incidentInitialized();
          if (!isActive) return;
          
          await loadTypes();
          if (!isActive) return;
          
          await loadSeverities();
          
        } catch (error) {
          if (isActive) {
            console.error('❌ Erreur SQLite dans useFocusEffect:', error);
          }
        }
      };
  
      initializeData();
  
      return () => { isActive = false; };
    }, [incidentInitialized, loadTypes, loadSeverities])
  );

  const [showImageOptions, setShowImageOptions] = useState(false);
  const image = getImageUri();

  return (
    <ScrollView style={styles.container}>
<Text style={styles.title}>Déclaration d&apos;Incident</Text>
      <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => router.push("/suivi-pepiniere/incident")}
      >
          <Text style={styles.actionButtonText}>Voir la liste</Text>
      </TouchableOpacity>

      {error ? <Text style={styles.errorText}>❌ {error}</Text> : null}
      {success ? <Text style={styles.successText}>✅ {success}</Text> : null}

      {/* Date et Heure */}
      <Text style={styles.label}>Date et heure de l&apos;incident</Text>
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

      {/* Type d'incident */}
      <Text style={[styles.label, { marginTop: 16 }]}>Type d&apos;incident</Text>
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
            keyExtractor={(item: TypeIncident) => item.id_nursery_type_incident}
            labelExtractor={(item: TypeIncident) => `${item.name}`}
          />
        )}
      </View>

      {/* Niveau de gravité */}
      <Text style={[styles.label, { marginTop: 16 }]}>Niveau de gravité</Text>
      <View style={styles.pickerWrapper}>
        {loadingSeverities ? (
          <ActivityIndicator />
        ) : (
          <CustomPicker
            items={severities}
            selectedValue={idSeverity}
            onValueChange={(val) => {
              if (val === -1) {
                handleIdSeverity(null as unknown as number);
              } else {
                handleIdSeverity(Number(val));
              }
            }}
            placeholder="-- Sélectionner la gravité --"
            keyExtractor={(item: Severity) => item.id_severity}
            labelExtractor={(item: Severity) => `${item.name}`}
          />
        )}
      </View>

      {/* Description */}
      <Text style={[styles.label, { marginTop: 16 }]}>Description de l&apos;incident</Text>
      <TextInput
        style={[styles.textInput, styles.textArea]}
        value={description || ""}
        onChangeText={handleDescription}
        placeholder="Décrivez l'incident en détail..."
        placeholderTextColor="#999"
        multiline={true}
        numberOfLines={4}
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
          title={submitting ? "Enregistrement..." : "Déclarer l'incident"}
          onPress={createIncident}
          disabled={!isFormValid || submitting}
        />
      </View>
    </ScrollView>
  );
};

export default IncidentFormScreen;