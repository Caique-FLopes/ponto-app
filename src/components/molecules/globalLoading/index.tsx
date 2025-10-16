import React from 'react';
import {View} from 'react-native';
import {ActivityIndicator, useTheme} from 'react-native-paper';
import {styles} from './styles';
import {useAppSelector} from '../../../store/hooks/useAppSelector';

const GlobalLoading: React.FC = () => {
  const theme = useTheme();
  const {isLoading} = useAppSelector(state => state.globalLoading);

  if (!isLoading) {
    return null;
  }

  return (
    <View style={styles.backdrop}>
      <ActivityIndicator
        animating={true}
        color={theme.colors.primary}
        size="large"
      />
    </View>
  );
};

export default GlobalLoading;
