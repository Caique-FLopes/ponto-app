import {DevicePickerProps} from './types';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';

const AndroidPicker: React.FC<DevicePickerProps> = ({
  value,
  onChange,
  handleClosePicker,
  mode = 'date',
}) => {

  const handleChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (event.type === 'dismissed') {
      handleClosePicker();
      return;
    }

    const currentDate = selectedDate;
    onChange(currentDate);
    handleClosePicker();
  };

  return (
    <DateTimePicker
      value={value}
      mode={mode}
      display="default"
      locale="pt-BR"
      onChange={handleChange}
    />
  );
};

export default AndroidPicker;
