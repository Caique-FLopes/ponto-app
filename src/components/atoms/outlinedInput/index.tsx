import {TextInput, TextInputProps} from 'react-native-paper';
import {styles} from './styles';

const OutlinedInput: React.FC<TextInputProps> = props => {
  return (
    <TextInput {...props} outlineStyle={styles.roundedBorder} mode="outlined" />
  );
};

export default OutlinedInput;
