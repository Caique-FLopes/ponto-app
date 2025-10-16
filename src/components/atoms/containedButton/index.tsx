import {Button, ButtonProps} from 'react-native-paper';
import { createStyles } from './styles';
import { useAppTheme } from '../../../theme/light';

const ContainedButton: React.FC<ButtonProps> = ({ style, ...props }) => {
  const theme = useAppTheme();
  const styles = createStyles(theme);
  return <Button {...props} style={[style, styles.button]} mode="contained" />;
};

export default ContainedButton;
