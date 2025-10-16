import {StyleSheet} from 'react-native';
import {useAppTheme} from '../../../theme/light';

export const getStyles = () => {
  const theme = useAppTheme();

  return StyleSheet.create({
    container: {
      display: 'flex',
      width: '100%',
      backgroundColor: theme.colors.primary,
    },
    content: {
      gap: 16,
    },
    nameText: {
      color: theme.colors.onPrimary,
      fontWeight: 700,
    },
    button: {
      color: theme.colors.onPrimary,
      alignSelf: 'flex-end',
    },
  });
};
