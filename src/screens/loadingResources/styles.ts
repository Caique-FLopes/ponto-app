import {StyleSheet} from 'react-native';
import {responsiveWidth, responsiveFontSize} from 'react-native-responsive-dimensions';

export const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressBar: {
    width: responsiveWidth(80),
  },
  logo: {
    width: responsiveWidth(65),
    height: responsiveWidth(65) / 3.5, //this division is used to mantain the LxA ratio
    resizeMode: 'cover',
    marginBottom: 32
  },
  text: {
    fontSize: responsiveFontSize(1.6),
  }
});
