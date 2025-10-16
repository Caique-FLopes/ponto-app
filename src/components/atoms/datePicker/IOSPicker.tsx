import {Modal, Pressable, Text, View} from 'react-native';
import {getStyles} from './styles';
import {DevicePickerProps} from './types';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { useAppTheme } from '../../../theme/light';

const IOSPicker: React.FC<DevicePickerProps> = ({
  value,
  handleClosePicker,
  onChange,
  mode = 'date',
}) => {
  const styles = getStyles();
  const theme = useAppTheme();

  const [currentDate, setCurrentDate] = useState<Date>(value);

  const onConfirm = () => {
    onChange(currentDate);
    handleClosePicker();
  };

  const onCancel = () => {
    setCurrentDate(value);
    handleClosePicker();
  };

  return (
    <Modal transparent visible animationType="fade">
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <DateTimePicker
            value={currentDate}
            mode={mode}
            display="spinner"
            locale="pt-BR"
            onChange={(_, date) => setCurrentDate(date ?? value)}
            textColor={theme.colors.textSecondary}
          />
          <View style={styles.modalButtons}>
              <Pressable onPress={onCancel} style={styles.buttonCancel}>
                <Text style={styles.buttonText}>Cancelar</Text>
              </Pressable>
              <Pressable onPress={onConfirm} style={styles.buttonConfirm}>
                <Text style={styles.buttonText}>Confirmar</Text>
              </Pressable>
            </View>
        </View>
      </View>
    </Modal>
  );
};

export default IOSPicker;
