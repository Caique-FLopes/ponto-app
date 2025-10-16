import React from 'react';
import {useAppSelector} from '../../../store/hooks/useAppSelector';
import {Avatar} from 'react-native-paper';
import { Image, StyleProp, ViewStyle } from 'react-native';
import { responsiveHeight } from 'react-native-responsive-dimensions';

interface Props {
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const GET_ICON_ACCOUNT = () =>
  require('../../../assets/icons/icon-account.png');

const UserAvatar: React.FC<Props> = ({style, size = responsiveHeight(20)}) => {
  const loggedUser = useAppSelector(state => state.auth.loggedUser);

  if (loggedUser?.avatar) {
    return (
      <Image
        width={size}
        height={size}
        source={{uri: loggedUser.avatar}}
        resizeMode="cover"
      />
    );
  }

  if (!loggedUser?.givenName || !loggedUser?.familyName) {
    return (
      <Image
        width={size}
        height={size}
        source={GET_ICON_ACCOUNT()}
        resizeMode="cover"
      />
    );
  }

  const firstChar = Array.from(loggedUser.givenName)[0].toUpperCase();
  const secondChar = Array.from(loggedUser.familyName)[0].toUpperCase();

  const avatarLabel = `${firstChar}${secondChar}`;
  return <Avatar.Text size={size} label={avatarLabel} style={style} />;
};

export default UserAvatar;
