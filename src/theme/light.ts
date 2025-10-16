import {MD3LightTheme as DefaultTheme, useTheme} from 'react-native-paper';

const theme = {
  ...DefaultTheme,
  colors: {
    primary: 'rgb(48, 127, 226)',
    onPrimary: 'rgb(255, 255, 255)',
    textPrimary: 'rgb(255, 255, 255)',
    textSecondary: 'rgb(0, 0, 0)',
    textThird: 'rgb(85, 85, 85)',
    primaryContainer: 'rgb(216, 226, 255)',
    decorationPrimary: 'rgb(246, 148, 0)',
    decorationSecondary: 'rgb(9, 52, 125)',
    onPrimaryContainer: 'rgb(0, 26, 67)',
    secondary: 'rgba(87, 94, 113, 0.3)',
    onSecondary: 'rgb(255, 255, 255)',
    secondaryContainer: 'rgb(219, 226, 249)',
    onSecondaryContainer: 'rgb(20, 27, 44)',
    tertiary: 'rgb(114, 85, 115)',
    onTertiary: 'rgb(255, 255, 255)',
    tertiaryContainer: 'rgb(252, 215, 251)',
    onTertiaryContainer: 'rgb(42, 19, 45)',
    error: 'rgb(186, 26, 26)',
    onError: 'rgb(255, 255, 255)',
    errorContainer: 'rgb(255, 218, 214)',
    onErrorContainer: 'rgb(65, 0, 2)',
    background: 'rgb(240, 240, 240)',
    onBackground: 'rgb(27, 27, 31)',
    surface: 'rgb(254, 251, 255)',
    onSurface: 'rgb(27, 27, 31)',
    surfaceVariant: 'rgb(225, 226, 236)',
    onSurfaceVariant: 'rgb(68, 71, 79)',
    outline: 'rgb(117, 119, 128)',
    outlineVariant: 'rgb(197, 198, 208)',
    shadow: 'rgb(0, 0, 0)',
    scrim: 'rgb(0, 0, 0)',
    inverseSurface: 'rgb(48, 48, 52)',
    inverseOnSurface: 'rgb(242, 240, 244)',
    inversePrimary: 'rgb(175, 198, 255)',
    elevation: {
      level0: 'transparent',
      level1: 'rgb(243, 243, 252)',
      level2: 'rgb(236, 238, 250)',
      level3: 'rgb(229, 233, 248)',
      level4: 'rgb(227, 232, 247)',
      level5: 'rgb(222, 229, 246)',
    },
    surfaceDisabled: 'rgba(27, 27, 31, 0.12)',
    onSurfaceDisabled: 'rgba(27, 27, 31, 0.38)',
    backdrop: 'rgba(46, 48, 56, 0.4)',
    alert: 'rgb(121, 89, 0)',
    onAlert: 'rgb(255, 255, 255)',
    alertContainer: 'rgb(255, 223, 160)',
    onAlertContainer: 'rgb(38, 26, 0)',
  },
};

export type AppTheme = typeof theme;

export const useAppTheme = () => useTheme<AppTheme>();

export default theme;
