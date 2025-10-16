import {ReactNode} from 'react';
import {styles} from './styles';
import {KeyboardAvoidingView, Platform} from 'react-native';

interface Props {
  children: ReactNode;
}

const FormContainer: React.FC<Props> = ({children}) => {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.keyboardContainer}>
      {children}
    </KeyboardAvoidingView>
  );
};

export default FormContainer;
