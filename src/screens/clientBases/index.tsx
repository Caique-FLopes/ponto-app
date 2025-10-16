import React from 'react';
import ScreenContainer from '../../components/atoms/screenContainer';
import ClientBaseCard from '../../components/molecules/clientBaseCard';
import {styles} from './styles';
import {Text} from 'react-native-paper';
import InputSearch from '../../components/atoms/inputSearch/InputSearch';
import useClientBases from './useClientBases';
import {text} from 'stream/consumers';

export default function ClientBasesScreen() {
  const {clientBases, textSearch, setTextSearch} = useClientBases();
  return (
    <ScreenContainer scrollable style={styles.container} useSafeArea>
      <Text variant="headlineSmall">Selecione a base para atuar</Text>
      <InputSearch
        placeholder="Pesquisar base"
        onChangeText={text => setTextSearch(text)}
        styles={styles.inputSearch}
      />
      {(textSearch !== '' && (
          <Text variant="bodyMedium" style={{marginBottom: 16}}>
            Resultados para: {textSearch}
          </Text>
        ) &&
        clientBases
          .filter(base =>
            base.name.toLowerCase().includes(textSearch.toLowerCase()),
          )
          .map(base => <ClientBaseCard clientBase={base} key={base.id} />)) ||
        clientBases.map(base => (
          <ClientBaseCard clientBase={base} key={base.id} />
        ))}
    </ScreenContainer>
  );
}
