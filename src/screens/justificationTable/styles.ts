import {StyleSheet, StatusBar} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

export const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      marginTop: responsiveHeight(1),
      paddingHorizontal: responsiveWidth(0.5),
      justifyContent: 'flex-start',
    },
    listContainerTitle: {
      justifyContent: 'center',
      height: responsiveHeight(5),
      borderTopRightRadius: 8,
      borderTopLeftRadius: 8,
      maxHeight: responsiveHeight(5),
      width: responsiveWidth(98),
      backgroundColor: theme.colors.primary,
      alignSelf: 'center',
    },
    listContainerBottom: {
      justifyContent: 'center',
      height: responsiveHeight(5),
      borderBottomRightRadius: 8,
      borderBottomLeftRadius: 8,
      maxHeight: responsiveHeight(5),
      width: responsiveWidth(98),
      backgroundColor: theme.colors.primary,
      alignSelf: 'center',
    },
    listContainer: {
      maxHeight: responsiveHeight(59),
      width: responsiveWidth(98),
      alignSelf: 'center',
    },
    infoCardContainer: {
      maxHeight: responsiveHeight(48),
      width: responsiveWidth(100),
      alignSelf: 'center',
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
    titleList: {
      fontSize: responsiveFontSize(1.5),
      fontWeight: 'bold',
      color: theme.colors.textPrimary,
      alignSelf: 'center',
    },
    title: {
      fontSize: responsiveFontSize(1.5),
      fontWeight: 'bold',
      color: theme.colors.textSecondary,
    },
    separator: {
      height: responsiveHeight(0.1),
      backgroundColor: theme.colors.secondary,
    },
    pickerContainer: {
      padding: responsiveWidth(0.5),
      marginBottom: responsiveHeight(1),
      width: responsiveWidth(48),
      height: responsiveHeight(8),
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      alignSelf: 'center',
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      alignContent: 'center',
    },
    tabIcon: {
      height: responsiveHeight(3),
      width: responsiveWidth(3),
      alignSelf: 'center',
    },
    pickerLabel: {
      alignItems: 'center',
      textAlign: 'center',
      fontSize: responsiveFontSize(1.4),
      color: theme.colors.textSecondary,
    },
    pickerLabelFirst1: {
      alignItems: 'center',
      textAlign: 'center',
      fontSize: responsiveFontSize(2.4),
      fontWeight: 'bold',
      color: theme.colors.decorationPrimary,
    },
    pickerLabelFirst2: {
      alignItems: 'center',
      textAlign: 'center',
      fontSize: responsiveFontSize(2.4),
      fontWeight: 'bold',
      color: theme.colors.decorationSecondary,
    },
    item: {
      padding: 10,
      borderBottomWidth: 1,
      borderColor: '#ccc',
      backgroundColor: theme.colors.onPrimary,
    },
    itemText: {
      fontSize: responsiveFontSize(1.5),
      color: theme.colors.textSecondary,
      fontWeight: 'bold',
    },
    itemTextAttachment: {
      fontSize: responsiveFontSize(1.3),
      color: theme.colors.primary,
    },
    itemTextAttachmentNone: {
      fontSize: responsiveFontSize(1.3),
      color: theme.colors.textThird,
    },
  });
