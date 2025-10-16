import {StyleSheet} from 'react-native';
import {useAppTheme} from '../../../theme/light';

export const getStyles = () => {
  const theme = useAppTheme();

  return StyleSheet.create({
    dialog: {
      shadowColor: 'transparent',
      backgroundColor: theme.colors.background,
    },
  });
};


