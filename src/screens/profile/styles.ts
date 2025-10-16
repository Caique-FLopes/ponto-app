import {StyleSheet} from 'react-native';
import {useAppTheme} from '../../theme/light';
import { responsiveFontSize, responsiveHeight, responsiveScreenWidth, responsiveWidth } from 'react-native-responsive-dimensions';

export const getStyles = () => {
  const theme = useAppTheme();

  return StyleSheet.create({
    avatarContainer: {
      display: 'flex',
      width: '100%',
      height: responsiveHeight(20),
      resizeMode: 'contain',
      marginBottom: responsiveHeight(2),
      marginTop: responsiveHeight(5),
      alignItems: 'center',
    },
    infoContainer: {
      display: 'flex',
      gap: responsiveHeight(1),
      paddingHorizontal: responsiveWidth(5),
    },
    divider: {
      height: responsiveHeight(0.2),
      marginVertical: responsiveHeight(1),
    },
    infoItemContainer: {
      gap: responsiveHeight(0.5),
    },
    labelInfo: {
      fontSize: responsiveFontSize(1.5),
      fontWeight: 400,
      letterSpacing: 2,
      textTransform: 'uppercase',
      color: theme.colors.textThird,
      fontFamily: 'Figtree'
    },
    valueInfo: {
      color: theme.colors.primary,
      fontWeight: 400,
      fontSize: responsiveFontSize(2.4),
      letterSpacing: -0.41,
      fontFamily: 'Figtree'
    },
    valueInfoLarge: {
      fontSize: responsiveFontSize(4),
    },
    info:{
      fontSize: responsiveFontSize(1.5),
      color: theme.colors.textPrimary,
      fontFamily: 'Figtree',
      letterSpacing: -0.41,
      fontWeight: '400',
      alignSelf: 'flex-start',
      paddingHorizontal: responsiveWidth(5),
      backgroundColor: theme.colors.primary,
      borderRadius: 16,
      paddingVertical: responsiveHeight(1),
      textAlign: 'left',
      marginTop: responsiveHeight(2),
      marginBottom: responsiveHeight(2),
      marginHorizontal: responsiveScreenWidth(5),
    }
  });
};
