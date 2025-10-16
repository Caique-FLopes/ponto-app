import React, {useCallback} from 'react';
import {BackHandler} from 'react-native';
import {NavigationProp, useFocusEffect} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import ProfileScreen from '../screens/profile';
import JustificationRequestScreen from '../screens/requestJustification';
import JustificationTableScreen from '../screens/justificationTable';
import LoginScreen from '../screens/login';
import CheckPointFacialRecognitionScreen from '../screens/checkPointFacialRecognition';
import CheckPointTableScreen from '../screens/checkPointTable';
import LoadingResourcesScreen from '../screens/loadingResources';
import ClientBasesScreen from '../screens/clientBases';
import CheckPointMirrorScreen from '../screens/checkPointMirror';
import {styles} from './styles';
import {Icon, useTheme} from 'react-native-paper';
import {Image, TouchableOpacity} from 'react-native';
import {navigationRef} from './RootNavigation';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {useAppSelector} from '../store/hooks/useAppSelector';
import {useNavigation} from '@react-navigation/native';
import {resetGenericPassword} from 'react-native-keychain';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const GET_ICON_CHECKPOINT_MIRROR = () =>
  require('../assets/icons/icon-checkpoint-mirror.png');
const GET_ICON_TABLE_CHECKPOINT = () =>
  require('../assets/icons/icon-table-checkpoint.png');
const GET_ICON_PROFILE = () => require('../assets/icons/icon-account.png');
const GET_ICON_TABLE = () => require('../assets/icons/icon-table.png');
const GET_ICON_EXIT = () => require('../assets/icons/icon-exit.png');
const GET_ICON_ponto = () => require('../assets/icons/icon-ponto-mono.png');
const GET_ICON_DIALOG = () => require('../assets/icons/icon-dialog.png');
const GET_ICON_DIALOG_PLUS = () =>
  require('../assets/icons/icon-dialog-plus.png');
const GET_ICON_FACIAL_RECOGNITION = () =>
  require('../assets/icons/icon-facial-recognition.png');

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Tabs() {
  const roles = useAppSelector(state => state.auth.loggedUser?.roles);
  const isCollector = roles?.includes('collector');
  const isFacial = roles?.includes('app-modulo-facial');
  const isApp = roles?.includes('app');
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const mainRoles = roles || [];
  const insets = useSafeAreaInsets();

  const handleLogout = () => {
    resetGenericPassword({service: 'jwt'});
    resetGenericPassword({service: 'gryfo-token'});
    navigation.navigate('Login');
  };

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        return true;
      };
      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => subscription.remove();
    }, []),
  );

  if (isCollector) {
    return (
      <Tab.Navigator
        screenOptions={{
          headerStyle: [styles.tabHeaderStyles],
          headerTitleAlign: 'center',
          headerTitleStyle: styles.tabHeaderTitleStyle,
          headerTintColor: '#777777',
          headerLeft: () => (
            <Image
              source={GET_ICON_ponto()}
              width={responsiveHeight(4)}
              height={responsiveHeight(4)}
              style={styles.tabHeaderIcon}
            />
          ),
          headerRight: () => (
            <TouchableOpacity
              onPress={handleLogout}
              style={styles.iconContainer}>
              <Image
                source={GET_ICON_EXIT()}
                width={responsiveHeight(4)}
                height={responsiveHeight(4)}
                style={styles.tabHeaderIconLogout}
              />
            </TouchableOpacity>
          ),
          tabBarStyle: [
            styles.tabBar,
            {
              paddingBottom:
                insets.bottom > 0 ? insets.bottom : responsiveHeight(1.5),
              height:
                responsiveHeight(9) +
                (insets.bottom > 0 ? insets.bottom : responsiveHeight(1.5)),
            },
          ],
          tabBarIconStyle: styles.tabBarIcon,
          tabBarLabelStyle: styles.tabBarLabel,
          tabBarLabelPosition: 'below-icon',
        }}
        initialRouteName="facialRecognition">
        <Tab.Screen
          name="facialRecognition"
          component={CheckPointFacialRecognitionScreen}
          options={{
            tabBarLabel: 'Registro facial',
            title: 'Registro facial',
            tabBarIcon: ({color, size}) => (
              <Image
                source={GET_ICON_FACIAL_RECOGNITION()}
                width={size}
                height={size}
                style={styles.tabIcon}
                tintColor={color}
                resizeMode="contain"
              />
            ),
          }}
        />
      </Tab.Navigator>
    );
  }

  if (isFacial) {
    return (
      <Tab.Navigator
        screenOptions={{
          headerStyle: [styles.tabHeaderStyles],
          headerTitleAlign: 'center',
          headerTitleStyle: styles.tabHeaderTitleStyle,
          headerTintColor: '#777777',
          headerLeft: () => (
            <Image
              source={GET_ICON_ponto()}
              width={responsiveHeight(4)}
              height={responsiveHeight(4)}
              style={styles.tabHeaderIcon}
            />
          ),
          headerRight: () => (
            <TouchableOpacity
              onPress={handleLogout}
              style={styles.iconContainer}>
              <Image
                source={GET_ICON_EXIT()}
                width={responsiveHeight(4)}
                height={responsiveHeight(4)}
                style={styles.tabHeaderIconLogout}
              />
            </TouchableOpacity>
          ),
          tabBarStyle: [styles.tabBar],
          tabBarIconStyle: styles.tabBarIcon,
          tabBarLabelStyle: styles.tabBarLabel,
          tabBarLabelPosition: 'below-icon',
        }}
        initialRouteName="facialRecognition">
        <Tab.Screen
          name="CheckPointMirror"
          component={CheckPointMirrorScreen}
          options={{
            tabBarLabel: 'Espelho Ponto',
            title: 'Espelho Ponto',
            tabBarIcon: ({color, size}) => (
              <Image
                source={GET_ICON_CHECKPOINT_MIRROR()}
                width={size}
                height={size}
                style={styles.tabIcon}
                tintColor={color}
                resizeMode="contain"
              />
            ),
          }}
        />
        <Tab.Screen
          name="justify"
          component={JustificationRequestScreen}
          options={{
            tabBarLabel: 'Justificar',
            title: 'Justificar',
            tabBarIcon: ({color, size}) => (
              <Image
                source={GET_ICON_DIALOG_PLUS()}
                width={size}
                height={size}
                style={styles.tabIcon}
                tintColor={color}
                resizeMode="contain"
              />
            ),
          }}
        />
        <Tab.Screen
          name="facialRecognition"
          component={CheckPointFacialRecognitionScreen}
          options={{
            tabBarLabel: 'Registro facial',
            title: 'Registro facial',
            tabBarIcon: ({color, size}) => (
              <Image
                source={GET_ICON_FACIAL_RECOGNITION()}
                width={size}
                height={size}
                style={styles.tabIcon}
                tintColor={color}
                resizeMode="contain"
              />
            ),
          }}
        />
        <Tab.Screen
          name="requests"
          component={JustificationTableScreen}
          options={{
            tabBarLabel: 'Solicitações',
            title: 'Solicitações',
            tabBarIcon: ({color, size}) => (
              <Image
                source={GET_ICON_DIALOG()}
                width={size}
                height={size}
                style={styles.tabIcon}
                tintColor={color}
                resizeMode="contain"
              />
            ),
          }}
        />
        <Tab.Screen
          name="profile"
          component={ProfileScreen}
          options={{
            tabBarLabel: 'Perfil',
            title: 'Perfil',
            tabBarIcon: ({color, size}) => (
              <Image
                source={GET_ICON_PROFILE()}
                width={size}
                height={size}
                style={styles.tabIcon}
                tintColor={color}
                resizeMode="contain"
              />
            ),
          }}
        />
      </Tab.Navigator>
    );
  }

  if (isApp) {
    return (
      <Tab.Navigator
        screenOptions={{
          headerStyle: [styles.tabHeaderStyles],
          headerTitleAlign: 'center',
          headerTitleStyle: styles.tabHeaderTitleStyle,
          headerTintColor: '#777777',
          headerLeft: () => (
            <Image
              source={GET_ICON_ponto()}
              width={responsiveHeight(4)}
              height={responsiveHeight(4)}
              style={styles.tabHeaderIcon}
            />
          ),
          headerRight: () => (
            <TouchableOpacity
              onPress={handleLogout}
              style={styles.iconContainer}>
              <Image
                source={GET_ICON_EXIT()}
                width={responsiveHeight(4)}
                height={responsiveHeight(4)}
                style={styles.tabHeaderIconLogout}
              />
            </TouchableOpacity>
          ),
          tabBarStyle: [styles.tabBar],
          tabBarIconStyle: styles.tabBarIcon,
          tabBarLabelStyle: styles.tabBarLabel,
          tabBarLabelPosition: 'below-icon',
        }}
        initialRouteName="CheckPointMirror">
        <Tab.Screen
          name="CheckPointMirror"
          component={CheckPointMirrorScreen}
          options={{
            tabBarLabel: 'Espelho Ponto',
            title: 'Espelho Ponto',
            tabBarIcon: ({color, size}) => (
              <Image
                source={GET_ICON_CHECKPOINT_MIRROR()}
                width={size}
                height={size}
                style={styles.tabIcon}
                tintColor={color}
                resizeMode="contain"
              />
            ),
          }}
        />
        <Tab.Screen
          name="justify"
          component={JustificationRequestScreen}
          options={{
            tabBarLabel: 'Justificar',
            title: 'Justificar',
            tabBarIcon: ({color, size}) => (
              <Image
                source={GET_ICON_DIALOG_PLUS()}
                width={size}
                height={size}
                style={styles.tabIcon}
                tintColor={color}
                resizeMode="contain"
              />
            ),
          }}
        />
        <Tab.Screen
          name="requests"
          component={JustificationTableScreen}
          options={{
            tabBarLabel: 'Solicitações',
            title: 'Solicitações',
            tabBarIcon: ({color, size}) => (
              <Image
                source={GET_ICON_DIALOG()}
                width={size}
                height={size}
                style={styles.tabIcon}
                tintColor={color}
                resizeMode="contain"
              />
            ),
          }}
        />
        <Tab.Screen
          name="profile"
          component={ProfileScreen}
          options={{
            tabBarLabel: 'Perfil',
            title: 'Perfil',
            tabBarIcon: ({color, size}) => (
              <Image
                source={GET_ICON_PROFILE()}
                width={size}
                height={size}
                style={styles.tabIcon}
                tintColor={color}
                resizeMode="contain"
              />
            ),
          }}
        />
      </Tab.Navigator>
    );
  }

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: [styles.tabHeaderStyles],
        headerTitleAlign: 'center',
        headerTitleStyle: styles.tabHeaderTitleStyle,
        headerTintColor: '#777777',
        headerLeft: () => (
          <Image
            source={GET_ICON_ponto()}
            width={responsiveHeight(4)}
            height={responsiveHeight(4)}
            style={styles.tabHeaderIcon}
          />
        ),
        headerRight: () => (
          <TouchableOpacity onPress={handleLogout} style={styles.iconContainer}>
            <Image
              source={GET_ICON_EXIT()}
              width={responsiveHeight(4)}
              height={responsiveHeight(4)}
              style={styles.tabHeaderIconLogout}
            />
          </TouchableOpacity>
        ),
        tabBarStyle: [styles.tabBar],
        tabBarIconStyle: styles.tabBarIcon,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarLabelPosition: 'below-icon',
      }}
      initialRouteName="profile">
      <Tab.Screen
        name="profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Perfil',
          title: 'Perfil',
          tabBarIcon: ({color, size}) => (
            <Image
              source={GET_ICON_PROFILE()}
              width={size}
              height={size}
              style={styles.tabIcon}
              tintColor={color}
              resizeMode="contain"
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export type RootStackParamList = {
  Login: undefined;
  ClientBases: undefined;
  LoadingResources: undefined;
  Tabs: undefined;
  Timesheet: undefined;
  FacialRecognition: undefined;
  Checkpoint: undefined;
  CheckpointMirror: undefined;
};

function StackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}
      initialRouteName="Login">
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="ClientBases" component={ClientBasesScreen} />
      <Stack.Screen
        name="LoadingResources"
        component={LoadingResourcesScreen}
      />
      <Stack.Screen name="Tabs" component={Tabs} />
      <Stack.Screen
        name="FacialRecognition"
        component={CheckPointFacialRecognitionScreen}
      />
      <Stack.Screen
        name="CheckpointMirror"
        component={CheckPointMirrorScreen}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const theme = useTheme();

  const MyTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: theme.colors.primary,
      background: theme.colors.background,
    },
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={MyTheme} ref={navigationRef}>
        <StackNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
