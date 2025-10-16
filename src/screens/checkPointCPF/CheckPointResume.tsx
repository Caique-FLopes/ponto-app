import {View} from 'react-native';
import {ICheckPoint} from '../../commom/types/checkPoint';
import {Text} from 'react-native-paper';
import {getStyles} from './styles';

interface Props {
  resume?: ICheckPoint;
}

export const CheckPointResume: React.FC<Props> = ({resume}) => {
  const styles = getStyles();
  return (
    <View style={styles.resumeContainer}>
      <View>
        <Text variant="titleMedium">CPF:</Text>
        <Text>{resume?.collaborator_cpf || 'Não informado'}</Text>
      </View>
      <View>
        <Text variant="titleMedium">Data e Hora do Ponto:</Text>
        <Text>{resume?.loc_timestamp || 'Não informado'}</Text>
      </View>
      <View>
        <Text variant="titleMedium">Tipo de Identificação:</Text>
        <Text>{resume?.identifier_type || 'Não informado'}</Text>
      </View>
      <View>
        <Text variant="titleMedium">Tipo de Marcação:</Text>
        <Text>{resume?.marking_type || 'Não informado'}</Text>
      </View>
    </View>
  );
};
