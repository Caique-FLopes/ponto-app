import {StyleSheet} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useAppTheme} from '../../../theme/light';

export const getStyles = () => {
  const theme = useAppTheme();
  return StyleSheet.create({
    inputContainer: {
      borderWidth: 1,
      padding: 12,
      borderRadius: 8,
      marginBottom: responsiveHeight(0.4),
      backgroundColor: '#fff',
      color: theme.colors.textSecondary,
    },
    label: {
      fontSize: responsiveFontSize(1.2),
      color: theme.colors.textSecondary,
      marginBottom: responsiveHeight(0.4),
    },
    value: {
      fontSize: 16,
      color: theme.colors.textSecondary,
    },
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.5)',
      padding: 20,
    },
    modalContent: {
      backgroundColor: '#fff',
      borderRadius: 10,
      padding: 16,
      alignItems: 'center',
    },
    dateTimePicker: {
      width: '100%',
    },
    modalButtons: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 16,
      width: '100%',
    },
    buttonCancel: {
      flex: 1,
      backgroundColor: theme.colors.secondary,
      padding: 12,
      marginRight: 8,
      borderRadius: 8,
    },
    buttonConfirm: {
      flex: 1,
      backgroundColor: theme.colors.primary,
      padding: 12,
      marginLeft: 8,
      borderRadius: 8,
    },
    buttonText: {
      color: theme.colors.textPrimary,
      textAlign: 'center',
    },
  });
};
