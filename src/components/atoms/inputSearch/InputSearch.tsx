import {TextInput} from 'react-native-paper';

interface InputSearchProps {
  placeholder?: string;
  onChangeText?: (text: string) => void;
  styles?: object;
}

export default function InputSearch({
  placeholder,
  onChangeText,
  styles,
}: InputSearchProps) {
  return (
    <TextInput
      mode="outlined"
      placeholder={placeholder}
      style={styles}
      onChangeText={onChangeText}
    />
  );
}
