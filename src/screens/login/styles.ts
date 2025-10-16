import {StyleSheet} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useAppTheme} from '../../theme/light';

export const getStyles = () => {
  const theme = useAppTheme();
  return StyleSheet.create({
    screenContainer: {
      backgroundColor: theme.colors.primary,
    },
    logoContainer: {
      alignItems: 'center',
      position: 'absolute',
      top: responsiveHeight(30),
    },
    logo: {
      width: responsiveWidth(65),
      height: responsiveWidth(65) / 3.5,
      resizeMode: 'cover',
    },
    inputsContainer: {
      width: responsiveWidth(80),
      gap: 12,
      position: 'relative',
      top: responsiveHeight(30),
    },
    backgroundImage: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      height: responsiveHeight(100),
      resizeMode: 'cover',
      position: 'relative',
      top: -responsiveHeight(5),
    },
    buttonContainer: {
      alignSelf: 'center',
      width: 150,
    },
    icon: {
      resizeMode: 'contain',
    },
    versionContainer: {
      position: 'absolute',
      top: 32,
      left: 16,
      zIndex: 99,
      backgroundColor: 'rgba(255,255,255,0.2)',
      borderRadius: 6,
      paddingHorizontal: 8,
      paddingVertical: 16,
    },
    versionText: {
      fontSize: 12,
      color: theme.colors.primary,
      fontWeight: 'bold',
    },
  });
};
