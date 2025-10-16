import React, {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {getStyles} from './styles';
import {Platform} from 'react-native';
import {DatePickerProps, DevicePickerProps} from './types';
import AndroidPicker from './AndroidPicker';
import IOSPicker from './IOSPicker';

const formatDate = (date: Date): string =>
  `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1)
    .toString()
    .padStart(2, '0')}/${date.getFullYear()}`;

const DatePicker: React.FC<DatePickerProps> = ({
  label = 'Selecione uma data:',
  showLabelInsideBox,
  value,
  onChange,
  mode = 'date',
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const isIOS = Platform.OS === 'ios';

  const showDatepicker = () => {
    setShowPicker(true);
  };

  const handleClosePicker = () => {
    setShowPicker(false);
  };

  const styles = getStyles();

  const devicePickerProps: DevicePickerProps = {
    value,
    onChange,
    handleClosePicker,
    mode,
  };

  const handleRenderPicker = () => {
    if (!showPicker) return null;

    if (isIOS) return <IOSPicker {...devicePickerProps} />;

    return <AndroidPicker {...devicePickerProps} />;
  };

  return (
    <View>
      {!showLabelInsideBox && <Text style={styles.label}>{label}</Text>}
      <TouchableOpacity onPress={showDatepicker} style={styles.inputContainer}>
        {showLabelInsideBox && <Text style={styles.label}>{label}</Text>}
        <Text style={styles.value}>{formatDate(value)}</Text>
      </TouchableOpacity>

      {handleRenderPicker()}
    </View>
  );
};

export default DatePicker;
