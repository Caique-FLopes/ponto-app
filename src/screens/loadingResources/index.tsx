import React, {useEffect} from 'react';
import ScreenContainer from '../../components/atoms/screenContainer';
import {styles} from './styles';
import {ProgressBar, Text} from 'react-native-paper';
import {Image} from 'react-native';
import useGryfoSettings from './useGryfoSettings';
import useCollaboratorInfo from './useCollaboratorInfo';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../../navigation/navigators';
import Toast from 'react-native-toast-message';
import {BackHandler} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {useCallback} from 'react';
import {useAppSelector} from '../../store/hooks/useAppSelector';

const GET_LOGO = () => require('../../assets/logos/ponto-logo-black-mono.png');

export default function LoadingResourcesScreen() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const {progressMessage, dispatchGryfoSettings} = useGryfoSettings();
  const {fetchCollaborator} = useCollaboratorInfo();
  const roles = useAppSelector(state => state.auth.loggedUser?.roles);
  const isCollector = roles?.includes('collector');

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => true;
      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );
      return () => subscription.remove();
    }, []),
  );

  const handleLoadingScreen = async () => {
    try {
      if (isCollector) {
        await dispatchGryfoSettings();
      } else {
        const collaborator = await fetchCollaborator();
        if (collaborator?.integrate_with_gryfo) {
          const gryfoSettingsSuccess = await dispatchGryfoSettings();
          if (!gryfoSettingsSuccess) {
            navigation.navigate('ClientBases');
            Toast.show({
              type: 'error',
              text1: 'Não foi possível realizar a sincronização!',
              text2: 'Selecione outra base e tente novamente.',
            });
            return;
          }
        }
      }

      navigation.navigate('Tabs');
    } catch (error) {}
  };

  useEffect(() => {
    handleLoadingScreen();
  }, []);

  return (
    <ScreenContainer style={styles.container} useSafeArea>
      <Image source={GET_LOGO()} style={styles.logo} />
      <ProgressBar indeterminate style={styles.progressBar} />
      <Text style={styles.text}>{progressMessage}</Text>
    </ScreenContainer>
  );
}
