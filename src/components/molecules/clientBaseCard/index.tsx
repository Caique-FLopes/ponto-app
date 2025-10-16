import {Button, Card, Text} from 'react-native-paper';
import {IClientBase} from '../../../commom/types/clientBase';
import {useAppDispatch} from '../../../store/hooks/useAppDispatch';
import {setSelectedClientBase} from '../../../store/slices/auth';
import {getStyles} from './styles';
import {View} from 'react-native';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../../../navigation/navigators';

interface Props {
  clientBase: IClientBase;
}

const ClientBaseCard: React.FC<Props> = ({clientBase}) => {
  const {name} = clientBase;
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const handleClickOnSelect = async () => {
    dispatch(setSelectedClientBase(clientBase));
    navigation.navigate('LoadingResources');
  };

  const styles = getStyles();

  return (
    <Card style={styles.container} mode="contained">
      <Card.Content style={styles.content}>
        <View>
          <Text numberOfLines={1} variant="titleMedium" style={styles.nameText}>
            {name}
          </Text>
        </View>
        <Button
          mode="text"
          textColor={styles.button.color}
          style={styles.button}
          onPress={handleClickOnSelect}>
          SELECIONAR
        </Button>
      </Card.Content>
    </Card>
  );
};

export default ClientBaseCard;
