import React, {useState} from 'react';
import {Image, ImageBackground, View, Text} from 'react-native';

import useLogin from './useLogin';
import {getStyles} from './styles';
import ScreenContainer from '../../components/atoms/screenContainer';
import OutlinedInput from '../../components/atoms/outlinedInput';
import ContainedButton from '../../components/atoms/containedButton';
import {TextInput} from 'react-native-paper';
import {useFocusEffect} from '@react-navigation/native';
import {hideGlobalLoading} from '../../store/slices/globalLoading';
import {useAppDispatch} from '../../store/hooks/useAppDispatch';
import DeviceInfo from 'react-native-device-info';
import {buildVersionMask} from '../../commom/utils/buildVersionMask';

const GET_ICON_ENTER = () => require('../../assets/icons/icon-enter.png');
const GET_ICON_CLEAR = () => require('../../assets/icons/icon-close.png');
const GET_ICON_SHOW_PSW = () => require('../../assets/icons/icon-show-psw.png');
const GET_LOGO = () => require('../../assets/logos/ponto-logo-black-mono.png');
const GET_BACKGROUND = () =>
  require('../../assets/backgrounds/background-login.png');

export default function LoginScreen() {
  const styles = getStyles();
  const {formState, handleFormState, handleLogin} = useLogin();
  const [showPsw, setShowPsw] = useState<boolean>(false);
  const dispatch = useAppDispatch();

  const appVersion = DeviceInfo.getVersion();
  const buildNumber = buildVersionMask(DeviceInfo.getBuildNumber());

  const handleChangeUsername = (text: string) => {
    handleFormState('username', text);
  };

  const handleClearUsername = () => {
    handleFormState('username', '');
  };

  const handleChangePassword = (text: string) => {
    handleFormState('password', text);
  };

  useFocusEffect(
    React.useCallback(() => {
      dispatch(hideGlobalLoading());
      return () => {};
    }, []),
  );

  const handleToggleShowPsw = () => setShowPsw(prev => !prev);

  return (
    <ScreenContainer style={styles.screenContainer}>
      <ImageBackground source={GET_BACKGROUND()} style={styles.backgroundImage}>
        <View style={styles.logoContainer}>
          <Image source={GET_LOGO()} style={styles.logo} />
        </View>
        <View style={styles.inputsContainer}>
          <OutlinedInput
            onChangeText={handleChangeUsername}
            value={formState.username}
            placeholder="Nome de usuário"
            right={
              <TextInput.Icon
                onPress={handleClearUsername}
                icon={({size}) => (
                  <Image
                    source={GET_ICON_CLEAR()}
                    style={styles.icon}
                    width={size}
                    height={size}
                  />
                )}
              />
            }
          />
          <OutlinedInput
            onChangeText={handleChangePassword}
            value={formState.password}
            placeholder="Senha"
            secureTextEntry={!showPsw}
            right={
              <TextInput.Icon
                onPress={handleToggleShowPsw}
                icon={({size}) => (
                  <Image
                    source={GET_ICON_SHOW_PSW()}
                    style={styles.icon}
                    width={size}
                    height={size}
                  />
                )}
              />
            }
          />
          <View style={styles.buttonContainer}>
            <ContainedButton
              onPress={handleLogin}
              icon={({size}) => (
                <Image
                  source={GET_ICON_ENTER()}
                  style={styles.icon}
                  width={size}
                  height={size}
                />
              )}>
              ENTRAR
            </ContainedButton>
          </View>
        </View>
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>{`Versão: ${appVersion}`}</Text>
        </View>
      </ImageBackground>
    </ScreenContainer>
  );
}
