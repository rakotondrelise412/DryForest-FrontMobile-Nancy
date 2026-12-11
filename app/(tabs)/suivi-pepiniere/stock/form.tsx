import { useSpecies } from "@/src/hooks/species.hook";
import { useStock } from "@/src/hooks/stock.hook";
import { Species } from "@/src/types/entities/species.entity";
import React from "react";
import {
    ActivityIndicator,
    Button,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { styles } from "@/assets/css/stock";
import { CustomPicker } from "@/app/components/custom-picker";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";

const StockFormScreen: React.FC = () => {
  const { species, loading, loadSpecies } = useSpecies();

  const {
    idSpecies,
    quantity,
    submitting,
    error,
    success,
    createStock,
    handleIdSpecies,
    handleQuantity,
    stockInitialized,
    formattedDate,
    isFormValid,
  } = useStock();
    
  useFocusEffect(
    React.useCallback(() => {
      let isActive = true;
    
      const initializeData = async (): Promise<void> => {
        try {
          stockInitialized();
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
    }, [stockInitialized, loadSpecies])
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Saisie de Stock</Text>
        <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => router.push("/suivi-pepiniere/stock")}
        >
            <Text style={styles.actionButtonText}>Voir la liste</Text>
        </TouchableOpacity>

      {error ? <Text style={styles.errorText}>❌ {error}</Text> : null}
      {success ? <Text style={styles.successText}>✅ {success}</Text> : null}

      {/* Date */}
      <Text style={styles.label}>Date de stock</Text>
      <View style={styles.readOnlyInput}>
        <Text style={styles.inputText}>
          {formattedDate}
        </Text>
      </View>

      {/* Species list */}
      <Text style={[styles.label, { marginTop: 12 }]}>Espèce</Text>
      <View style={styles.pickerWrapper}>
        {loading ? (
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
      <Text style={[styles.label, { marginTop: 12 }]}>Quantité</Text>
      <TextInput
        style={styles.numberInput}
        value={quantity ? quantity.toString() : "0"}
        onChangeText={(text) => {
          const numericValue = text ? parseInt(text, 10) : 0;
          if (!isNaN(numericValue)) {
            handleQuantity(numericValue);
          }
        }}
        keyboardType="number-pad"
        selectTextOnFocus={true}
      />

      {/* Submit */}
      <View style={styles.submitContainer}>
        <Button
          title={submitting ? "Enregistrement..." : "Enregistrer le stock"}
          onPress={createStock}
          disabled={!isFormValid || submitting}
        />
      </View>
    </ScrollView>
  );
};

export default StockFormScreen;