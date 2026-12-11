import React, { useState } from 'react';
import { 
  Modal, 
  FlatList, 
  TouchableOpacity, 
  Text, 
  View, 
  StyleSheet,
  ListRenderItem,
  Dimensions 
} from 'react-native';

interface CustomPickerProps<T> {
  items: T[];
  selectedValue: any;
  onValueChange: (value: any) => void;
  placeholder?: string;
  keyExtractor: (item: T) => string | number;
  labelExtractor: (item: T) => string;
}

export const CustomPicker = <T,>({ 
  items, 
  selectedValue, 
  onValueChange, 
  placeholder = "Sélectionner...",
  keyExtractor,
  labelExtractor,
}: CustomPickerProps<T>): React.JSX.Element => {
  const [modalVisible, setModalVisible] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });

  const selectedItem = items.find(item => 
    keyExtractor(item) === selectedValue
  );

  // Référence pour positionner le dropdown
  const triggerRef = React.useRef<View>(null);

  const measureTrigger = () => {
    if (triggerRef.current) {
      triggerRef.current.measureInWindow((x, y, width, height) => {
        setDropdownPosition({
          top: y + height,
          left: x,
          width: width
        });
        setModalVisible(true);
      });
    }
  };

  const renderItem: ListRenderItem<T> = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.dropdownItem,
        keyExtractor(item) === selectedValue && styles.dropdownItemSelected
      ]}
      onPress={() => {
        onValueChange(keyExtractor(item));
        setModalVisible(false);
      }}
    >
      <Text style={styles.dropdownItemText}>{labelExtractor(item)}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.pickerWrapper}>
      {/* Bouton déclencheur */}
      <TouchableOpacity
        ref={triggerRef}
        style={styles.pickerTrigger}
        onPress={measureTrigger}
        activeOpacity={0.7}
      >
        <Text style={[
          styles.pickerText,
          !selectedItem && styles.placeholderText
        ]}>
          {selectedItem ? labelExtractor(selectedItem) : placeholder}
        </Text>
        <Text style={styles.arrow}>▼</Text>
      </TouchableOpacity>

      {/* Dropdown style HTML */}
      <Modal 
        visible={modalVisible} 
        animationType="fade"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity 
          style={styles.dropdownOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={[
            styles.dropdownContainer,
            {
              top: dropdownPosition.top,
              left: dropdownPosition.left,
              width: dropdownPosition.width
            }
          ]}>
            <FlatList
              data={items}
              keyExtractor={(item) => keyExtractor(item).toString()}
              renderItem={renderItem}
              style={styles.dropdownList}
              nestedScrollEnabled={true}
              showsVerticalScrollIndicator={true}
              initialNumToRender={20}
              maxToRenderPerBatch={20}
              windowSize={10}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  pickerWrapper: {
    backgroundColor: "#f8f8f8",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    overflow: "hidden",
  },
  pickerTrigger: {
    height: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  pickerText: {
    fontSize: 16,
    color: "#222",
    flex: 1,
  },
  placeholderText: {
    color: "#888",
  },
  arrow: {
    fontSize: 12,
    color: "#666",
    marginLeft: 8,
  },
  dropdownOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  dropdownContainer: {
    position: 'absolute',
    backgroundColor: 'white',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    maxHeight: 200,
  },
  dropdownList: {
    flex: 1,
  },
  dropdownItem: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  dropdownItemSelected: {
    backgroundColor: '#007AFF',
  },
  dropdownItemText: {
    fontSize: 16,
    color: "#222",
  },
});

// Style pour l'item sélectionné dans la dropdown
styles.dropdownItemSelected = {
  backgroundColor: '#e3f2fd',
};