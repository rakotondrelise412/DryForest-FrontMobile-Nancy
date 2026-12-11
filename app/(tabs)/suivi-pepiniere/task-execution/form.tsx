import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Button,
  ActivityIndicator,
  ScrollView,
  TextInput,
} from "react-native";
import { useTaskExecution } from "@/src/hooks/taskExecution.hook";
import { Task } from "@/src/types/entities/task.entity";
import { useTask } from "@/src/hooks/task.hook";
import { styles } from "@/assets/css/task-execution";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";

const TaskExecutionFormScreen: React.FC = () => {
  const { otherTask, tasks, loading, loadTaskOther, loadTasks } = useTask();

  const {
    values,
    descriptions,
    submitting,
    error,
    success,
    errorDescri,
    otherTasksId,
    addOtherTask,
    createTaskExecution,
    handleTaskValueChange,
    handleTaskDescriChange,
    taskExecutionInitialized,
    formattedDate,
    isFormValid,
  } = useTaskExecution();
    
  useFocusEffect(
    React.useCallback(() => {
      let isActive = true;
    
      const initializeData = async (): Promise<void> => {
        try {
          taskExecutionInitialized();
          if (!isActive) return;
          await loadTaskOther();
          await loadTasks();
          
        } catch (error) {
          if (isActive) {
            console.error('❌ Erreur SQLite dans useFocusEffect:', error);
          }
        }
      };
    
      initializeData();
    
      return () => { isActive = false; };
    }, [taskExecutionInitialized, loadTasks])
  );

  const renderTaskInput = (task: Task) => {
    const currentValue = values[task.id_task];
    const currentDescription = descriptions[task.id_task];

    if (task.input_type === 'BOOLEAN') {
      return (
        <View style={styles.row}>
          <TouchableOpacity
            style={[
              styles.booleanButton,
              currentValue === true && styles.booleanButtonActive,
            ]}
            onPress={() => handleTaskValueChange(task.id_task, true)}
          >
            <Text style={
              currentValue === true ? styles.booleanTextActive : styles.booleanText
            }>
              Oui
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.booleanButton,
              currentValue === false && styles.booleanButtonActive,
            ]}
            onPress={() => handleTaskValueChange(task.id_task, false)}
          >
            <Text style={
              currentValue === false ? styles.booleanTextActive : styles.booleanText
            }>
              Non
            </Text>
          </TouchableOpacity>
        </View>
      );
    } else if (task.input_type === 'NUMBER') {
      return (
        <TextInput
          style={styles.numberInput}
          value={currentValue ? currentValue.toString() : "0"}
          onChangeText={(text) => {
            const numericValue = text ? parseInt(text, 10) : 0;
            if (!isNaN(numericValue)) {
              handleTaskValueChange(task.id_task, numericValue);
            }
          }}
          keyboardType="number-pad"
          selectTextOnFocus={true}
        />
      );
    } else if (task.input_type === 'UNDEFINED') {
      return (
        <View style={styles.otherContainer}>

          <TextInput
            style={styles.descriptionInput}
            value={currentDescription || ''}
            onChangeText={(text) => handleTaskDescriChange(task.id_task, text)}
            placeholder="Décrivez l'activité réalisée..."
            multiline={true}
            numberOfLines={2}
          />

          <View style={styles.quantityRow}>
            <Text style={styles.quantityLabel}>Quantité (optionnel):</Text>
            <TextInput
              style={styles.quantityInput}
              value={
                (currentValue && (typeof currentValue !== 'boolean')) ? currentValue.toString() : ""
              }
              onChangeText={(text) => {
                const numericValue = text ? parseInt(text, 10) : 0;
                if (!isNaN(numericValue)) {
                  handleTaskValueChange(task.id_task, numericValue);
                }
              }}
              keyboardType="number-pad"
              placeholder="0"
            />
          </View>
        </View>
      );
    }

    return null;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.title}>Autres tâches effectuées</Text>
      <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => router.push("/suivi-pepiniere/task-execution")}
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

      {/* Tasks List */}
      <Text style={[styles.label, { marginTop: 20, marginBottom: 12 }]}>Tâches</Text>
      
      {loading ? (
        <ActivityIndicator size="large" style={styles.loader} />
      ) : (
        <View style={styles.tasksContainer}>
          {tasks.filter(task => task.name !== 'Autre').map((task: Task) => (
            <View key={task.id_task} style={styles.taskCard}>
              <Text style={styles.taskName}>{task.name}</Text>              
              {renderTaskInput(task)}
            </View>
          ))}
        </View>
      )}
      
      {/* Activités Non Planifiées */}
      {otherTask && (
        <View style={styles.otherSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Activités Non Planifiées</Text>
            <TouchableOpacity style={styles.addOtherButton} onPress={addOtherTask}>
              <Text style={styles.addOtherText}>+ Ajouter</Text>
            </TouchableOpacity>
          </View>
          
          {otherTasksId.map(tempId => (
            <View key={tempId} style={styles.taskCard}>
              <Text style={styles.taskName}>📝 Autre activité</Text>
              {renderTaskInput({
                id_task: tempId,
                name: otherTask.name, 
                input_type: otherTask.input_type
              } as Task)}
            </View>
          ))}

          {/* Message d'erreur description */}
          {errorDescri ? <Text style={styles.errorDescri}>{errorDescri}</Text> : null}
        </View>
      )}
      
      {/* Submit */}
      <View style={styles.submitContainer}>
        <Button
          title={submitting ? "Enregistrement..." : "Enregistrer les tâches"}
          onPress={createTaskExecution}
          disabled={!isFormValid || submitting || loading}
        />
      </View>
    </ScrollView>
  );
};

export default TaskExecutionFormScreen;