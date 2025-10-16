import React from 'react';
import AppNavigator from './src/navigation/navigators';
import Toast from 'react-native-toast-message';
import {PaperProvider} from 'react-native-paper';
import GlobalLoading from './src/components/molecules/globalLoading';
import {Provider} from 'react-redux';
import {store} from './src/store';
import theme from './src/theme/light';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {DatabaseProvider} from './src/setup/DatabaseProvider';

export default function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <DatabaseProvider>
          <PaperProvider theme={theme}>
            <AppNavigator />
            <GlobalLoading />
          </PaperProvider>
        </DatabaseProvider>
      </Provider>
      <Toast />
    </SafeAreaProvider>
  );
}
