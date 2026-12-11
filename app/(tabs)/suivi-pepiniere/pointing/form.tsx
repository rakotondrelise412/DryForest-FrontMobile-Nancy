import React from "react";

import { usePerson } from "@/src/hooks/person.hook";
import { usePointing } from "@/src/hooks/pointing.hook";
import { Person } from "@/src/types/entities/user.entity";
import { ActivityIndicator, Button, Text, TouchableOpacity, View } from "react-native";
import { styles } from "@/assets/css/pointing";
import { CustomPicker } from "@/app/components/custom-picker";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";

const PointingFormScreen: React.FC = () => {
  const { persons, loading, loadPersons} = usePerson();

  const {
    isEntry,
    idPerson,
    submitting,
    error,
    success,
    createPointing,
    handleIsEntry,
    handleIdPerson,
    pointingInitialized,
    formattedDate,
    formattedTime,
    isFormValid,
  } = usePointing();
    
  useFocusEffect(
    React.useCallback(() => {
      let isActive = true;
    
      const initializeData = async (): Promise<void> => {
        try {
          pointingInitialized();
          if (!isActive) return;
          
          await loadPersons();
          
        } catch (error) {
          if (isActive) {
            console.error('❌ Erreur SQLite dans useFocusEffect:', error);
          }
        }
      };
    
      initializeData();
    
      return () => { isActive = false; };
    }, [pointingInitialized, loadPersons])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Saisie Pointage</Text>
      <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => router.push("/suivi-pepiniere/pointing")}
      >
          <Text style={styles.actionButtonText}>Voir la liste</Text>
      </TouchableOpacity>

      {error ? <Text style={styles.errorText}>❌ {error}</Text> : null}
      {success ? <Text style={styles.successText}>✅ {success}</Text> : null}

      {/* Date */}
      <Text style={styles.label}>Date du jour</Text>
      <View style={styles.readOnlyInput}>
        <Text style={styles.inputText}>
          {formattedDate}
        </Text>
      </View>

      {/* Heure */}
      <Text style={styles.label}>Heure</Text>
      <View style={styles.readOnlyInput}>
        <Text style={styles.inputText}>
          {formattedTime}
        </Text>
      </View>

      {/* Etat du pointage */}
      <Text style={[styles.label, { marginTop: 12 }]}>Type</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.typeButton,
            isEntry === 1 ? styles.typeButtonActive : null,
          ]}
          onPress={() => handleIsEntry(1)}
        >
          <Text style={isEntry === 1 ? styles.typeTextActive : styles.typeText}>Entrée</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.typeButton,
            isEntry === 0 ? styles.typeButtonActive : null,
          ]}
          onPress={() => handleIsEntry(0)}
        >
          <Text style={isEntry === 0 ? styles.typeTextActive : styles.typeText}>Sortie</Text>
        </TouchableOpacity>
      </View>

      {/* Liste des personnes */}
      <Text style={[styles.label, { marginTop: 12 }]}>Personne</Text>
      <View style={styles.pickerWrapper}>
        {loading ? (
          <ActivityIndicator />
        ) : (
          <CustomPicker
            items={persons}
            selectedValue={idPerson}
            onValueChange={(val) => {
              if (val === -1) {
                handleIdPerson(null as unknown as number);
              } else {
                handleIdPerson(Number(val));
              }
            }}
            placeholder="-- Sélectionner une personne --"
            keyExtractor={(item: Person) => item.id_person}
            labelExtractor={(item: Person) => `${item.last_name} ${item.first_name}`}
          />
        )}
      </View>

      {/* Boutton */}
      <View style={{ marginTop: 18 }}>
        <Button
          title={submitting ? "Enregistrement..." : "Enregistrer le pointage"}
          onPress={createPointing}
          disabled={!isFormValid || submitting}
        />
      </View>
      
    </View>
  );
};

export default PointingFormScreen;
