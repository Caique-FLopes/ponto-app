import {StyleSheet} from 'react-native';
import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {useAppTheme} from '../../theme/light';

export const getStyles = () => {
  const theme = useAppTheme();
  return StyleSheet.create({
    container: {
      alignItems: 'center',
      paddingTop: responsiveHeight(1),
    },
    resumeCard: {
      borderRadius: 8,
      gap: responsiveHeight(0.5),
      width: responsiveWidth(80),
      padding: responsiveWidth(4),
      marginBottom: responsiveHeight(2),
      backgroundColor: theme.colors.surface,
    },
    modalContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    scrollApresentation: {
      //paddingVertical: responsiveHeight(2),
      paddingTop: responsiveHeight(3),
      paddingBottom: responsiveHeight(3),
    },
    card: {
      width: responsiveWidth(80),
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.onPrimary,
      borderRadius: 8,
      padding: 20,
    },
    title: {
      fontSize: responsiveFontSize(1.5),
      color: theme.colors.textSecondary,
      fontWeight: 'bold',
      marginBottom: responsiveHeight(0),
    },
    text: {
      fontSize: responsiveFontSize(1.4),
    },
    titleAlert: {
      fontSize: responsiveFontSize(3),
      textAlign: 'center',
      color: theme.colors.primary,
      fontWeight: 'bold',
      marginBottom: responsiveHeight(0.5),
    },
    textAlert: {
      fontSize: responsiveFontSize(1.6),
      textAlign: 'left',
    },
    icon: {
      width: responsiveHeight(15),
      height: responsiveHeight(20),
      resizeMode: 'contain',
      color: theme.colors.primary,
      alignSelf: 'center',
      marginBottom: responsiveHeight(1),
    },
    messageBox: {
      backgroundColor: theme.colors.backdrop,
      position: 'absolute',
      top: 8,
      alignSelf: 'center',
      width: responsiveWidth(80),
      zIndex: 1,
      padding: 2,
    },
    messageText: {
      fontSize: responsiveFontSize(3),
      textAlign: 'center',
      color: theme.colors.textPrimary,
    },
    tip: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 15,
    },
    boldText: {
      fontWeight: 'bold',
    },
  });
};
