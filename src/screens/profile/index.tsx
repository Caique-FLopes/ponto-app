import React from 'react';
import ScreenContainer from '../../components/atoms/screenContainer';
import {useAppSelector} from '../../store/hooks/useAppSelector';
import {View, Text} from 'react-native';
import UserAvatar from '../../components/molecules/userAvatar';
import {getStyles} from './styles';
import {cpfApplyMask} from '../../commom/utils/masks';
import ProfileInfo from './ProfileInfo';
import {Divider} from 'react-native-paper';
import DeviceInfo from 'react-native-device-info';
import { buildVersionMask } from '../../commom/utils/buildVersionMask';

export default function ProfileScreen() {
  const loggedUser = useAppSelector(state => state.auth.loggedUser);
  const styles = getStyles();
  const appVersion = DeviceInfo.getVersion();
  const buildVersion = DeviceInfo.getBuildNumber();

  return (
    <ScreenContainer>
      <View style={[styles.avatarContainer]}>
        <UserAvatar />
      </View>
      <View style={styles.infoContainer}>
        <ProfileInfo
          label="usuário"
          value={loggedUser?.name ?? 'Não informado'}
          largeValue
        />
        <Divider style={styles.divider} />
        <ProfileInfo
          label="e-mail"
          value={loggedUser?.email ?? 'Não informado'}
        />
        <Divider style={styles.divider} />
        <ProfileInfo
          label="documento"
          value={
            loggedUser?.cpf ? cpfApplyMask(loggedUser.cpf) : 'Não informado'
          }
        />
      </View>
      <View>
        <Text style={styles.info}>
          {`Versão: ${appVersion} (${buildVersion ? buildVersionMask(buildVersion) : 'N/A'})`}
        </Text>
      </View>
    </ScreenContainer>
  );
}
