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
    },
    inputText: {
      fontSize: 16,
      color: theme.colors.textSecondary,
    },
    label: {
      fontSize: responsiveFontSize(1.2),
      color: theme.colors.textSecondary,
      marginBottom: responsiveHeight(0.4),
    },
    modalOverlay: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.5)',
      paddingHorizontal: 20,
    },
    modalContent: {
      backgroundColor: '#fff',
      borderRadius: 10,
      maxHeight: '50%',
      padding: 10,
    },
    optionItem: {
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderBottomColor: '#eee',
      borderBottomWidth: 1,
    },
    optionText: {
      color: theme.colors.textSecondary,
      fontSize: 16,
    },
  });
};
