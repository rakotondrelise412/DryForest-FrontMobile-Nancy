import React from "react";
import {
  View,
  Text,
  Button,
  TextInput,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity
} from "react-native";
import { usePlotCapacity } from "@/src/hooks/plotCapacity.hook";
import { Pot } from "@/src/types/entities/pot.entity";
import { usePot } from "@/src/hooks/pot.hook";
import { usePlot } from "@/src/hooks/plot.hook";
import { CustomPicker } from "@/app/components/custom-picker";
import { useFocusEffect } from "@react-navigation/native";
import { styles } from "@/assets/css/plot-capacity";
import { router, useLocalSearchParams } from "expo-router";

const PlotCapacityFormScreen: React.FC = () => {
  const { pots, loading: loadingPot, loadPots } = usePot();
  const { plots, loadPlots } = usePlot();
  
  const { uuidPlot: uuidPlotFormParams } = useLocalSearchParams<{ uuidPlot: string }>();
  const plot = plots.find(plot => plot.uuid_plot === uuidPlotFormParams);
  
  const {
    quantityPot,
    idPot,
    exists,
    active,
    submitting,
    error,
    success,
    createPlotCapacity,
    handleQuantityPot,
    handleIdPot,
    plotCapacityInitialized,
    isFormValid,
  } = usePlotCapacity(uuidPlotFormParams);
  
  useFocusEffect(
    React.useCallback(() => {
      let isActive = true;
  
      const initializeData = async (): Promise<void> => {
        try {
          await plotCapacityInitialized();
          if (!isActive) return;
          
          await loadPlots();
          if (!isActive) return;
          
          await loadPots();
          
        } catch (error) {
          if (isActive) {
            console.error('❌ Erreur SQLite dans useFocusEffect:', error);
          }
        }
      };
  
      initializeData();
  
      return () => { isActive = false; };
    }, [plotCapacityInitialized, loadPlots, loadPots])
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Capacité de Parcelle</Text>
        <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push("/suivi-pepiniere/plot")}
        >
            <Text style={styles.actionButtonText}>Voir la liste</Text>
        </TouchableOpacity>

      {error ? <Text style={styles.errorText}>❌ {error}</Text> : null}
      {success ? <Text style={styles.successText}>✅ {success}</Text> : null}

      {/* Plot Selection - Modal au lieu de Picker */}
      <Text style={styles.label}>Parcelle</Text>
      <View style={styles.readOnlyInput}>
        <Text style={styles.inputText}>
          {plot && `${plot.name} (${plot.width}m x ${plot.length}m)`}
        </Text>
      </View>

      {/* Pot Selection - Modal au lieu de Picker */}
      <Text style={[styles.label, { marginTop: 16 }]}>Type de Pot</Text>
      <View style={styles.pickerWrapper}>
        {loadingPot ? (
          <ActivityIndicator />
        ) : (
          <CustomPicker
            items={pots}
            selectedValue={idPot}
            onValueChange={(val) => {
              if (val === -1) {
                handleIdPot(null as unknown as number);
              } else {
                handleIdPot(Number(val));
              }
            }}
            placeholder="-- Sélectionner un pot --"
            keyExtractor={(item: Pot) => item.id_pot}
            labelExtractor={(item: Pot) => `${item.size}cm`}
          />
        )}
      </View>

      {/* Quantity */}
      <Text style={[styles.label, { marginTop: 16 }]}>Quantité de Pots</Text>
      <TextInput
        style={[styles.textInput, exists && styles.disabledInput]}
        value={quantityPot ? quantityPot.toString() : "0"}
        onChangeText={(text) => {
          const numericValue = text ? parseInt(text, 10) : 0;
          if (!isNaN(numericValue)) {
            handleQuantityPot(numericValue);
          }
        }}
        keyboardType="number-pad"
        selectTextOnFocus={!exists}
        editable={!exists}
      />
      <Text style={styles.autoSelectedText}>
        {exists 
          ? active ? '(Capacité actuelle)' : '(Capacité existant et fixe)'
          : '(Nouvelle capacité)'
        }
      </Text>

      {/* Submit */}
      <View style={styles.submitContainer}>
        <Button
          title={submitting ? "Enregistrement..." : "Enregistrer la capacité"}
          onPress={createPlotCapacity}
          disabled={!isFormValid || submitting}
        />
      </View>
    </ScrollView>
  );
};

export default PlotCapacityFormScreen;