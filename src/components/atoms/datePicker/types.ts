import {DateTimePickerEvent} from '@react-native-community/datetimepicker';

export interface DatePickerProps {
  value: Date;
  onChange: (date?: Date) => void;
  label?: string;
  showLabelInsideBox?: boolean;
  mode?: 'date' | 'time';
}

export interface DevicePickerProps {
  value: Date;
  onChange: (selectedDate?: Date) => void;
  handleClosePicker: () => void;
  mode?: 'date' | 'time';
}

