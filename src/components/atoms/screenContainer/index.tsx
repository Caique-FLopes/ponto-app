import React, {ReactNode} from 'react';
import {ScrollView, StyleProp, View, ViewStyle} from 'react-native';
import {styles} from './styles';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import FormContainer from '../formContainer';

interface Props {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  scrollable?: boolean;
  useSafeArea?: boolean;
}

const ScreenContainer: React.FC<Props> = ({
  children,
  style,
  scrollable,
  useSafeArea,
}) => {
  const {top, bottom} = useSafeAreaInsets();

  const safeAreaStyles = {
    paddingTop: useSafeArea ? top : 0,
    paddingBottom: useSafeArea ? bottom : 0,
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <FormContainer>
          {scrollable ? (
            <ScrollView>
              <View
                style={[
                  styles.container,
                  styles.scrollable,
                  safeAreaStyles,
                  style,
                ]}>
                {children}
              </View>
            </ScrollView>
          ) : (
            <View
              style={[
                styles.container,
                styles.scrollable,
                safeAreaStyles,
                style,
              ]}>
              {children}
            </View>
          )}
        </FormContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default ScreenContainer;
