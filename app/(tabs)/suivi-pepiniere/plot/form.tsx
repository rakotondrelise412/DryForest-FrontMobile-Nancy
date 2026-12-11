import React from "react";
import { View, Text, Button, TextInput, ScrollView, TouchableOpacity } from "react-native";
import { usePlot } from "@/src/hooks/plot.hook";
import { styles } from "@/assets/css/plot";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";

const PlotFormScreen: React.FC = () => {
  const {
    namePlot,
    widthPlot,
    lengthPlot,
    submitting,
    error,
    success,
    createPlot,
    handleNamePlot,
    handleWidthPlot,
    handleLengthPlot,
    plotInitialized,
    isFormValid,
  } = usePlot();
    
  useFocusEffect(
    React.useCallback( () => {
      plotInitialized();
    }, [plotInitialized])
  );

  // Calculate area
  const area = widthPlot && lengthPlot ? (widthPlot * lengthPlot).toFixed(2) : "0.00";

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Création de Parcelle</Text>
      <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => router.push("/suivi-pepiniere/plot")}
      >
          <Text style={styles.actionButtonText}>Voir la liste</Text>
      </TouchableOpacity>

      {error ? <Text style={styles.errorText}>❌ {error}</Text> : null}
      {success ? <Text style={styles.successText}>✅ {success}</Text> : null}

      {/* Nom de la parcelle */}
      <Text style={styles.label}>Nom de la parcelle</Text>
      <TextInput
        style={styles.textInput}
        value={namePlot || ""}
        onChangeText={handleNamePlot}
        placeholder="Entrez le nom de la parcelle"
        placeholderTextColor="#999"
      />

      {/* Largeur */}
      <Text style={[styles.label, { marginTop: 16 }]}>Largeur (mètres)</Text>
      <TextInput
        style={styles.numberInput}
        value={widthPlot ? `${widthPlot}m` : "0m"}
        onChangeText={(text) => {
          const numericValue = text ? parseInt(text, 10) : 0;
          if (!isNaN(numericValue)) {
            handleWidthPlot(numericValue);
          }
        }}
        keyboardType="number-pad"
        selectTextOnFocus={true}
      />

      {/* Longueur */}
      <Text style={[styles.label, { marginTop: 16 }]}>Longueur (mètres)</Text>
      <TextInput
        style={styles.numberInput}
        value={lengthPlot ? `${lengthPlot}m` : "0m"}
        onChangeText={(text) => {
          const numericValue = text ? parseInt(text, 10) : 0;
          if (!isNaN(numericValue)) {
            handleLengthPlot(numericValue);
          }
        }}
        keyboardType="number-pad"
        selectTextOnFocus={true}
      />

      {/* Surface calculée */}
      {(widthPlot && lengthPlot) && (
        <View style={styles.areaContainer}>
          <Text style={styles.areaLabel}>Surface calculée</Text>
          <Text style={styles.areaValue}>{area} m²</Text>
        </View>
      )}

      {/* Submit */}
      <View style={styles.submitContainer}>
        <Button
          title={submitting ? "Création..." : "Créer la parcelle"}
          onPress={createPlot}
          disabled={!isFormValid || submitting}
        />
      </View>
    </ScrollView>
  );
};

export default PlotFormScreen;