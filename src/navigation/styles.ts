import {StyleSheet} from 'react-native';
import {responsiveHeight, responsiveFontSize} from 'react-native-responsive-dimensions';
import { Platform } from 'react-native';

export const styles = StyleSheet.create({
  tabBar: {
  paddingTop: responsiveHeight(1),
  paddingBottom: Platform.OS === 'android' ? responsiveHeight(1.5) : 0,
  height: Platform.OS === 'android' ? responsiveHeight(10.5) : responsiveHeight(9),
  alignItems: 'center',
  elevation: 0,
  backgroundColor: 'white',
  position: 'absolute',
},
  tabBarIcon: {
    marginBottom: 0,
  },
  tabBarLabel: {
    fontSize: responsiveFontSize(1),
    marginTop: responsiveHeight(0.3),
  },
  tabIcon: {
    height: responsiveHeight(3),
    width: responsiveHeight(3),
  },
  tabHeaderStyles: {
    elevation: 0,
    backgroundColor: 'white',
    height: responsiveHeight(10),
  },
  tabHeaderTitleStyle: {
    fontWeight: '400',
    fontSize: responsiveFontSize(1.5),
    textTransform: 'uppercase',
    alignSelf: 'center',
  },
  tabHeaderIcon: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    resizeMode: 'contain',
    position: 'absolute',
    left: 30,
  },
  tabHeaderIconLogout: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    resizeMode: 'contain',
    position: 'absolute',
    right: 30,
  },
  iconContainer: {
    flex: 1,
    alignContent: 'center',
    justifyContent: 'center',
  }
})