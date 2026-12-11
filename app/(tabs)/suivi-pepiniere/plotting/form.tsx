import React from "react";
import {
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  Button,
  TextInput,
  ScrollView,
} from "react-native";
import { usePlotting } from "@/src/hooks/plotting.hook";
import { Plot } from "@/src/types/entities/plot.entity";
import { Species } from "@/src/types/entities/species.entity";
import { usePlot } from "@/src/hooks/plot.hook";
import { useSpecies } from "@/src/hooks/species.hook";
import { styles } from "@/assets/css/plotting";
import { CustomPicker } from "@/app/components/custom-picker";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";

const PlottingFormScreen: React.FC = () => {
  const { plots, loading: loadingPlot, loadPlotsFree: loadPlots } = usePlot();
  const { species, loading: loadingSpeies, loadSpeciesWithStock: loadSpecies } = useSpecies();

  const {
    quantityPlotting,
    uuidPlot,
    idSpecies,
    stockError,
    submitting,
    error,
    success,
    createPlotting,
    handleQuantityPlotting,
    handleUuidPlot,
    handleIdSpecies,
    plottingInitialized,
    formattedDate,
    isFormValid,
  } = usePlotting();

  const handleSubmit = React.useCallback( async () => {
    const success = await createPlotting();
    if (success) {
      await loadPlots();
      await loadSpecies();
    }
  }, [createPlotting, loadPlots, loadSpecies]);
    
  useFocusEffect(
    React.useCallback(() => {
      let isActive = true;
    
      const initializeData = async (): Promise<void> => {
        try {
          plottingInitialized();
          if (!isActive) return;
          
          await loadPlots();
          if (!isActive) return;
          
          await loadSpecies();
          
        } catch (error) {
          if (isActive) {
            console.error('❌ Erreur SQLite dans useFocusEffect:', error);
          }
        }
      };
    
      initializeData();
    
      return () => { isActive = false; };
    }, [plottingInitialized, loadPlots, loadSpecies])
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Création de Semis</Text>
        <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push("/suivi-pepiniere/plotting")}
        >
            <Text style={styles.actionButtonText}>Voir la liste</Text>
        </TouchableOpacity>
      

      {error ? <Text style={styles.errorText}>❌ {error}</Text> : null}
      {success ? <Text style={styles.successText}>✅ {success}</Text> : null}

      {/* Date */}
      <Text style={styles.label}>Date de semis</Text>
      <View style={styles.readOnlyInput}>
        <Text style={styles.inputText}>
          {formattedDate}
        </Text>
      </View>

      {/* Plot Selection */}
      <Text style={[styles.label, { marginTop: 16 }]}>Parcelle</Text>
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

      {/* Species Selection */}
      <Text style={[styles.label, { marginTop: 16 }]}>Espèce</Text>
      <View style={styles.pickerWrapper}>
        {loadingSpeies ? (
          <ActivityIndicator />
        ) : (
          <CustomPicker
            items={species}
            selectedValue={idSpecies}
            onValueChange={(val) => {
              if (val === -1) {
                handleIdSpecies(null as unknown as number);
              } else {
                handleIdSpecies(Number(val));
              }
            }}
            placeholder="-- Sélectionner une espèce --"
            keyExtractor={(item: Species) => item.id_species}
            labelExtractor={(item: Species) => `${item.mg_name} (${item.scientific_name})`}
          />
        )}
      </View>

      {/* Quantity */}
      <Text style={[styles.label, { marginTop: 16 }]}>Quantité de semis</Text>
      <TextInput
        style={[styles.numberInput, stockError && styles.errorInput]}
        value={quantityPlotting ? quantityPlotting.toString() : "0"}
        onChangeText={(text) => {
          const numericValue = text ? parseInt(text, 10) : 0;
          if (!isNaN(numericValue)) {
            handleQuantityPlotting(numericValue);
          }
        }}
        keyboardType="number-pad"
        selectTextOnFocus={true}
      />

      {/* Message d'erreur stock */}
      {stockError ? <Text style={styles.stockErrorText}>{stockError}</Text> : null}

      {/* Submit */}
      <View style={styles.submitContainer}>
        <Button
          title={submitting ? "Création..." : "Créer le semis"}
          onPress={handleSubmit}
          disabled={!isFormValid || submitting}
        />
      </View>
    </ScrollView>
  );
};

export default PlottingFormScreen;