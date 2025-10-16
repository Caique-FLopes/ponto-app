import {StyleSheet} from 'react-native';
import { useAppTheme } from '../../theme/light';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';

export const getStyles = () => {
  const theme = useAppTheme();
  return StyleSheet.create({
    container: {
      padding: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    inputContainer: {
      width: responsiveWidth(80),
      gap: responsiveHeight(1),
    },
    iconClock: {
      width: responsiveHeight(20),
      height: responsiveHeight(20),
      resizeMode: 'contain',
      color: theme.colors.primary,
      fontSize: responsiveFontSize(2),
      alignSelf: 'center',
    },
    resumeContainer: {
      gap: responsiveHeight(1),
    },
  });
};
