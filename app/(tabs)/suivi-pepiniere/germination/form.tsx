import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Button,
  TextInput,
  ScrollView,
  ActivityIndicator
} from "react-native";
import { useGermination } from "@/src/hooks/germination.hook";
import { Plot } from "@/src/types/entities/plot.entity";
import { usePlot } from "@/src/hooks/plot.hook";
import { usePlotting } from "@/src/hooks/plotting.hook";
import { styles } from "@/assets/css/germination";
import { CustomPicker } from "@/app/components/custom-picker";
import { useFocusEffect } from "@react-navigation/native";
import { formatPlottingDisplay } from "@/src/utils/formatPlottings";
import { router } from "expo-router";

const GerminationFormScreen: React.FC = () => {
  const { plots, loading: loadingPlot, loadPlotsActiveGerm: loadPlots } = usePlot();

  const { 
    plottings, 
    loading: loadingPlotting, 
    uuidPlot, 
    handleUuidPlot, 
    plottingInitialized
  } = usePlotting();

  const {
    germinationQty,
    uuidPlotting,
    errorQty,
    submitting,
    error,
    success,
    createGermination,
    handleGerminationQty,
    handleUuidPlotting,
    germinationIniialized,
    formattedDate,
    isFormValid,
  } = useGermination();

  const handleSubmit = React.useCallback( async () => {
    const success = await createGermination();
    if (success) {
      plottingInitialized();
    }
  }, [createGermination, plottingInitialized]);

  // Formater l'affichage des semis
  const plottingDisplay = formatPlottingDisplay(plottings);
  const hasSinglePlotting = plottingDisplay.length === 1;

  // Sélection automatique si un seul semis
  React.useEffect(() => {
    if (hasSinglePlotting && !uuidPlotting) {
      handleUuidPlotting(plottingDisplay[0].uuid_plotting);
    }
  }, [hasSinglePlotting, uuidPlotting, plottingDisplay, handleUuidPlotting]);

  useFocusEffect(
    React.useCallback(() => {
      let isActive = true;

      const initializeData = async (): Promise<void> => {
        try {
          if (!isActive) return;
          await loadPlots();
          
          if (isActive) {
            plottingInitialized();
            germinationIniialized();
          }
          
        } catch (error) {
          if (isActive) console.error('❌ Erreur initialisation:', error);
        }
      };

      initializeData();

      return () => { isActive = false; };
    }, [])
  );
  
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Suivi Germination</Text>
      <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => router.push("/suivi-pepiniere/germination")}
      >
          <Text style={styles.actionButtonText}>Voir la liste</Text>
      </TouchableOpacity>

      {error ? <Text style={styles.errorText}>❌ {error}</Text> : null}
      {success ? <Text style={styles.successText}>✅ {success}</Text> : null}

      {/* Date */}
      <Text style={styles.label}>Date d&apos;observation</Text>
      <View style={styles.readOnlyInput}>
        <Text style={styles.inputText}>
          {formattedDate}
        </Text>
      </View>

      {/* Plot Selection */}
      <Text style={styles.label}>Parcelle</Text>
      <View style={styles.pickerWrapper}>
        {loadingPlot ? (
          <ActivityIndicator />
        ) : (
          <CustomPicker
            items={plots}
            selectedValue={uuidPlot}
            onValueChange={(val) => {
              if (val === -1) {
                handleUuidPlot(null as unknown as string);
              } else {
                handleUuidPlot(String(val));
              }
            }}
            placeholder="-- Sélectionner une parcelle --"
            keyExtractor={(item: Plot) => item.uuid_plot}
            labelExtractor={(item: Plot) => `${item.name} (${item.width}m x ${item.length}m)`}
          />
        )}
      </View>

      {/* Plotting Selection */}
      <Text style={[styles.label, { marginTop: 16 }]}>Semis</Text>
      <View style={styles.pickerWrapper}>
        {loadingPlotting ? (
          <ActivityIndicator />
        ) : plottings.length === 0 ? (
          <Text style={styles.noDataText}>Aucun semis actif dans cette parcelle</Text>
        ) : hasSinglePlotting ? (

          // Un seul semis : affichage simple avec sélection automatique
          <View style={styles.singlePlottingContainer}>
            <Text style={styles.singlePlottingText}>
              {plottingDisplay[0].display}
            </Text>
            <Text style={styles.autoSelectedText}>(Sélectionné automatiquement)</Text>
          </View>
        ) : (
          
          // Multiple semis : liste déroulante
          <CustomPicker
            items={plottingDisplay}
            selectedValue={uuidPlotting}
            onValueChange={(val) => {
              if (val === -1) {
                handleUuidPlotting(null as unknown as string);
              } else {
                handleUuidPlotting(String(val));
              }
            }}
            placeholder="-- Sélectionner un semis --"
            keyExtractor={(item) => item.uuid_plotting}
            labelExtractor={(item) => item.display}
          />
        )}
      </View>

      {/* Quantity */}
      <Text style={[styles.label, { marginTop: 16 }]}>Nombre de plants germés</Text>
      <TextInput
        style={[styles.numberInput, errorQty && styles.errorInput]}
        value={germinationQty ? germinationQty.toString() : "0"}
        onChangeText={(text) => {
          const numericValue = text ? parseInt(text, 10) : 0;
          if (!isNaN(numericValue)) {
            handleGerminationQty(numericValue);
          }
        }}
        keyboardType="number-pad"
        selectTextOnFocus={true}
      />
      
      {/* Message d'erreur quantity */}
      {errorQty ? <Text style={styles.errorQtyText}>{errorQty}</Text> : null}
      
      {/* Submit */}
      <View style={styles.submitContainer}>
        <Button
          title={submitting ? "Enregistrement..." : "Enregistrer la germination"}
          onPress={handleSubmit}
          disabled={!isFormValid || submitting}
        />
      </View>
    </ScrollView>
  );
};

export default GerminationFormScreen;