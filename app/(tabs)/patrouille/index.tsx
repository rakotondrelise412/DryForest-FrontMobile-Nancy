// app/patrouille/index.tsx
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Modal,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const options = {
  title: "Rapport de Patrouille",
};

export default function PatrouilleScreen() {
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedPatrolGroup, setSelectedPatrolGroup] = useState("");
  const [selectedObservationType, setSelectedObservationType] = useState("");
  const [selectedDateTime, setSelectedDateTime] = useState(new Date());
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [description, setDescription] = useState("");
  
  const [showZoneModal, setShowZoneModal] = useState(false);
  const [showPatrolGroupModal, setShowPatrolGroupModal] = useState(false);
  const [showObservationTypeModal, setShowObservationTypeModal] = useState(false);
  const [showDateTimeModal, setShowDateTimeModal] = useState(false);
  
  const scrollViewRef = useRef<ScrollView>(null);
  const [, setFocusedInput] = useState<string | null>(null);

  const zones = ["Zone Nord", "Zone Sud", "Zone Est", "Zone Ouest", "Zone Centre"];
  const patrolGroups = ["Groupe A", "Groupe B", "Groupe C", "Groupe D"];
  const observationTypes = ["Faune", "Flore", "Incident", "Activité humaine", "Météo"];

  const handleSubmit = () => {
    console.log({
      zone: selectedZone,
      patrolGroup: selectedPatrolGroup,
      observationType: selectedObservationType,
      dateTime: selectedDateTime,
      latitude,
      longitude,
      description,
    });
    alert('Rapport de patrouille enregistré avec succès!');
  };

  const handleInputFocus = (inputName: string) => {
    setFocusedInput(inputName);
    setTimeout(() => {
      scrollViewRef.current?.scrollTo({ y: 200, animated: true });
    }, 100);
  };

  const handleInputBlur = () => {
    setFocusedInput(null);
  };

  // Composant Picker personnalisé
  const CustomPicker = ({ 
    visible, 
    setVisible, 
    options, 
    selectedValue, 
    onSelect,
    title 
  }: {
    visible: boolean;
    setVisible: (visible: boolean) => void;
    options: string[];
    selectedValue: string;
    onSelect: (value: string) => void;
    title: string;
  }) => (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
    >
      <TouchableWithoutFeedback onPress={() => setVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{title}</Text>
            {options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={styles.modalOption}
                onPress={() => {
                  onSelect(option);
                  setVisible(false);
                }}
              >
                <Text style={styles.modalOptionText}>{option}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.modalCancel}
              onPress={() => setVisible(false)}
            >
              <Text style={styles.modalCancelText}>Annuler</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );

  const PickerButton = ({ value, onPress, placeholder }: {
    value: string;
    onPress: () => void;
    placeholder: string;
  }) => (
    <TouchableOpacity style={styles.pickerButton} onPress={onPress}>
      <Text style={styles.pickerButtonText}>
        {value || placeholder}
      </Text>
    </TouchableOpacity>
  );

  // Composant Date et Heure Picker amélioré (comme Animal Tracking)
  const DateTimePickerModal = () => {
    const [selectedHour, setSelectedHour] = useState(selectedDateTime.getHours());
    const [selectedMinute, setSelectedMinute] = useState(selectedDateTime.getMinutes());

    const handleConfirm = () => {
      const newDate = new Date(selectedDateTime);
      newDate.setHours(selectedHour);
      newDate.setMinutes(selectedMinute);
      setSelectedDateTime(newDate);
      setShowDateTimeModal(false);
    };

    return (
      <Modal
        visible={showDateTimeModal}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.dateTimeModalContent}>
            <Text style={styles.modalTitle}>Sélectionnez la date et l&apos;heure</Text>
            
            {/* Date */}
            <View style={styles.dateTimeSection}>
              <Text style={styles.dateLabel}>Date</Text>
              
              {/* Années */}
              <View style={styles.yearContainer}>
                <Text style={styles.dateSubLabel}>Année</Text>
                <ScrollView horizontal style={styles.yearScrollView}>
                  {Array.from({length: 10}, (_, i) => new Date().getFullYear() - 5 + i).map((year) => (
                    <TouchableOpacity
                      key={year}
                      style={[
                        styles.yearButton,
                        selectedDateTime.getFullYear() === year && styles.selectedDateButton
                      ]}
                      onPress={() => setSelectedDateTime(new Date(year, selectedDateTime.getMonth(), selectedDateTime.getDate()))}
                    >
                      <Text style={[
                        styles.yearButtonText,
                        selectedDateTime.getFullYear() === year && styles.selectedDateText
                      ]}>{year}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
              
              {/* Mois */}
              <View style={styles.monthContainer}>
                <Text style={styles.dateSubLabel}>Mois</Text>
                <View style={styles.monthGrid}>
                  {[
                    "Jan", "Fév", "Mar", "Avr", "Mai", "Juin",
                    "Juil", "Août", "Sep", "Oct", "Nov", "Déc"
                  ].map((month, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.monthButton,
                        selectedDateTime.getMonth() === index && styles.selectedDateButton
                      ]}
                      onPress={() => setSelectedDateTime(new Date(selectedDateTime.getFullYear(), index, selectedDateTime.getDate()))}
                    >
                      <Text style={[
                        styles.monthButtonText,
                        selectedDateTime.getMonth() === index && styles.selectedDateText
                      ]}>{month}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
              
              {/* Jours */}
              <View style={styles.dayContainer}>
                <Text style={styles.dateSubLabel}>Jour</Text>
                <ScrollView horizontal style={styles.dayScrollView}>
                  {Array.from({length: 31}, (_, i) => i + 1).map((day) => {
                    const daysInMonth = new Date(selectedDateTime.getFullYear(), selectedDateTime.getMonth() + 1, 0).getDate();
                    if (day > daysInMonth) return null;
                    
                    return (
                      <TouchableOpacity
                        key={day}
                        style={[
                          styles.dayButton,
                          selectedDateTime.getDate() === day && styles.selectedDateButton
                        ]}
                        onPress={() => setSelectedDateTime(new Date(selectedDateTime.getFullYear(), selectedDateTime.getMonth(), day))}
                      >
                        <Text style={[
                          styles.dayButtonText,
                          selectedDateTime.getDate() === day && styles.selectedDateText
                        ]}>{day}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </View>
            </View>

            {/* Heure */}
            <View style={styles.dateTimeSection}>
              <Text style={styles.dateLabel}>Heure</Text>
              <View style={styles.timeContainer}>
                <View style={styles.timeColumn}>
                  <Text style={styles.timeLabel}>Heures</Text>
                  <ScrollView style={styles.timeScrollView}>
                    {Array.from({length: 24}, (_, i) => i).map((hour) => (
                      <TouchableOpacity
                        key={hour}
                        style={[
                          styles.timeButton,
                          selectedHour === hour && styles.selectedDateButton
                        ]}
                        onPress={() => setSelectedHour(hour)}
                      >
                        <Text style={[
                          styles.timeButtonText,
                          selectedHour === hour && styles.selectedDateText
                        ]}>{hour.toString().padStart(2, '0')}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
                
                <View style={styles.timeColumn}>
                  <Text style={styles.timeLabel}>Minutes</Text>
                  <ScrollView style={styles.timeScrollView}>
                    {Array.from({length: 60}, (_, i) => i).map((minute) => (
                      <TouchableOpacity
                        key={minute}
                        style={[
                          styles.timeButton,
                          selectedMinute === minute && styles.selectedDateButton
                        ]}
                        onPress={() => setSelectedMinute(minute)}
                      >
                        <Text style={[
                          styles.timeButtonText,
                          selectedMinute === minute && styles.selectedDateText
                        ]}>{minute.toString().padStart(2, '0')}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              </View>
            </View>
            
            <View style={styles.dateModalActions}>
              <TouchableOpacity
                style={[styles.modalCancel, {flex: 1, marginRight: 10}]}
                onPress={() => setShowDateTimeModal(false)}
              >
                <Text style={styles.modalCancelText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalConfirm, {flex: 1}]}
                onPress={handleConfirm}
              >
                <Text style={styles.modalConfirmText}>OK</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <ScrollView 
          ref={scrollViewRef}
          style={styles.scrollView} 
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Rapport de Patrouille</Text>

          {/* Zone et Groupe de patrouille (côte à côte) */}
          <View style={styles.rowContainer}>
            <View style={[styles.inputContainer, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>Zone</Text>
              <PickerButton
                value={selectedZone}
                onPress={() => setShowZoneModal(true)}
                placeholder="Sélectionnez une zone"
              />
              <CustomPicker
                visible={showZoneModal}
                setVisible={setShowZoneModal}
                options={zones}
                selectedValue={selectedZone}
                onSelect={setSelectedZone}
                title="Sélectionnez une zone"
              />
            </View>

            <View style={[styles.inputContainer, { flex: 1 }]}>
              <Text style={styles.label}>Groupe de patrouille</Text>
              <PickerButton
                value={selectedPatrolGroup}
                onPress={() => setShowPatrolGroupModal(true)}
                placeholder="Sélectionnez un groupe"
              />
              <CustomPicker
                visible={showPatrolGroupModal}
                setVisible={setShowPatrolGroupModal}
                options={patrolGroups}
                selectedValue={selectedPatrolGroup}
                onSelect={setSelectedPatrolGroup}
                title="Sélectionnez un groupe"
              />
            </View>
          </View>

          {/* Type d'observation et Date/Heure (côte à côte) */}
          <View style={styles.rowContainer}>
            <View style={[styles.inputContainer, { flex: 2, marginRight: 10 }]}>
             <Text style={styles.label}>Type d&apos;observation</Text>
              <PickerButton
                value={selectedObservationType}
                onPress={() => setShowObservationTypeModal(true)}
                placeholder="Sélectionnez un type"
              />
              <CustomPicker
                visible={showObservationTypeModal}
                setVisible={setShowObservationTypeModal}
                options={observationTypes}
                selectedValue={selectedObservationType}
                onSelect={setSelectedObservationType}
                title="Sélectionnez un type"
              />
            </View>

            <View style={[styles.inputContainer, { flex: 1 }]}>
              <Text style={styles.label}>Date et Heure</Text>
              <TouchableOpacity 
                style={styles.dateButton}
                onPress={() => setShowDateTimeModal(true)}
              >
                <Text style={styles.dateText}>
                  {selectedDateTime.toLocaleString('fr-FR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <DateTimePickerModal />

          {/* Longitude et Latitude (côte à côte) */}
          <View style={styles.rowContainer}>
            <View style={[styles.inputContainer, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>Latitude</Text>
              <TextInput
                style={styles.textInput}
                value={latitude}
                onChangeText={setLatitude}
                onFocus={() => handleInputFocus('latitude')}
                onBlur={handleInputBlur}
                keyboardType="numeric"
                placeholder="Latitude"
                placeholderTextColor="#FFFFFFAA"
              />
            </View>

            <View style={[styles.inputContainer, { flex: 1 }]}>
              <Text style={styles.label}>Longitude</Text>
              <TextInput
                style={styles.textInput}
                value={longitude}
                onChangeText={setLongitude}
                onFocus={() => handleInputFocus('longitude')}
                onBlur={handleInputBlur}
                keyboardType="numeric"
                placeholder="Longitude"
                placeholderTextColor="#FFFFFFAA"
              />
            </View>
          </View>

          {/* Description */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.textInput, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              onFocus={() => handleInputFocus('description')}
              onBlur={handleInputBlur}
              placeholder="Description de l'observation"
              placeholderTextColor="#FFFFFFAA"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Bouton Valider */}
          <View style={styles.validateButtonContainer}>
            <TouchableOpacity style={styles.validateButton} onPress={handleSubmit}>
              <Text style={styles.validateButtonText}>Valider</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#955138",
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 30,
    marginTop: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  label: {
    color: "#FFFFFF",
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "600",
  },
  pickerButton: {
    backgroundColor: "#FFC975",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  pickerButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
  },
  textInput: {
    backgroundColor: "#FFC975",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    color: "#FFFFFF",
    fontSize: 16,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  dateButton: {
    backgroundColor: "#FFC975",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  dateText: {
    color: "#FFFFFF",
    fontSize: 14,
  },
  validateButtonContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  validateButton: {
    backgroundColor: "#C36922",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    width: '60%',
  },
  validateButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  dateTimeModalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    maxHeight: '90%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#955138',
  },
  modalOption: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalOptionText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  modalCancel: {
    paddingVertical: 15,
    marginTop: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalCancelText: {
    fontSize: 16,
    color: '#FF6B6B',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  modalConfirm: {
    paddingVertical: 15,
    marginTop: 10,
    backgroundColor: '#C36922',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalConfirmText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  dateTimeSection: {
    marginBottom: 20,
  },
  dateLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#955138',
  },
  dateSubLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
    color: '#955138',
  },
  yearContainer: {
    marginBottom: 15,
  },
  monthContainer: {
    marginBottom: 15,
  },
  dayContainer: {
    marginBottom: 15,
  },
  yearScrollView: {
    maxHeight: 50,
  },
  dayScrollView: {
    maxHeight: 50,
  },
  yearButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  monthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  monthButton: {
    width: '23%',
    paddingVertical: 8,
    marginBottom: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    alignItems: 'center',
  },
  dayButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  yearButtonText: {
    fontSize: 14,
    color: '#333',
  },
  monthButtonText: {
    fontSize: 12,
    color: '#333',
  },
  dayButtonText: {
    fontSize: 14,
    color: '#333',
  },
  selectedDateButton: {
    backgroundColor: '#FFC975',
  },
  selectedDateText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  dateModalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeContainer: {
    flexDirection: 'row',
    height: 200,
  },
  timeColumn: {
    flex: 1,
    marginHorizontal: 5,
  },
  timeLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
    textAlign: 'center',
    color: '#955138',
  },
  timeScrollView: {
    flex: 1,
  },
  timeButton: {
    paddingVertical: 8,
    marginVertical: 2,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    alignItems: 'center',
  },
  timeButtonText: {
    fontSize: 14,
    color: '#333',
  },
});