import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  GestureResponderEvent,
} from 'react-native';
import {getStyles} from './styles';

interface SelectInputProps {
  options: {label: string; value: string}[];
  selectedValue: string | null;
  onValueChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

const SelectInput: React.FC<SelectInputProps> = ({
  options,
  selectedValue,
  onValueChange,
  placeholder = 'Select an option',
  label,
}) => {
  const styles = getStyles();

  const [modalVisible, setModalVisible] = useState(false);

  const handleSelect = (value: string) => {
    onValueChange(value);
    setModalVisible(false);
  };

  const handleOpen = (e: GestureResponderEvent) => {
    setModalVisible(true);
  };

  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity style={styles.inputContainer} onPress={handleOpen}>
        <Text style={selectedValue && styles.inputText}>
          {options.find(option => option.value === selectedValue)?.label ||
            placeholder}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}>
        <TouchableOpacity
          style={styles.modalOverlay}
          onPressOut={() => setModalVisible(false)}
          activeOpacity={1}>
          <View style={styles.modalContent}>
            <FlatList
              data={options}
              keyExtractor={item => item.value}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.optionItem}
                  onPress={() => handleSelect(item.value)}>
                  <Text style={styles.optionText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default SelectInput;
