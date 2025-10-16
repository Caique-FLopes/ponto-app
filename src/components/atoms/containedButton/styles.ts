import {StyleSheet} from 'react-native';

export const createStyles = (theme: any) => {
  return StyleSheet.create({
    button: {
      backgroundColor: theme.colors.onSecondaryContainer,
      display: 'flex',
    },
  });
};
