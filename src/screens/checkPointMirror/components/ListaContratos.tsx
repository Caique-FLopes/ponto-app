// components/ListaContratos.tsx
import React, {useCallback} from 'react';
import {View, Text, FlatList, TouchableHighlight} from 'react-native';
import {Contract} from '../../../commom/types/contract';
import {styles} from '../styles';

interface Props {
  data: Contract[] | null;
  onSelect: (contract: Contract) => void;
}

const ListaContratos = ({data, onSelect}: Props) => {
  const renderItem = useCallback(
    ({item}: {item: Contract}) => (
      <TouchableHighlight style={styles.item} onPress={() => onSelect(item)}>
        <Text style={{color: '#000', fontSize: 16}}>
          {item.id} - {item.function}
        </Text>
      </TouchableHighlight>
    ),
    [onSelect],
  );

  if (!data) return null;

  return (
    <View style={styles.containerContracts}>
      <Text style={styles.titles}>Trocar de contrato:</Text>
      <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        initialNumToRender={10}
        windowSize={5}
      />
    </View>
  );
};

export default ListaContratos;
