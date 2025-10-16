import {getStyles} from '../styles';
import {Text} from 'react-native-paper';
import {Image, View} from 'react-native';

const GET_ICON_ALERT = () => require('../../../assets/icons/icon-alert.png');

const UnavailableFeature: React.FC = () => {
  const styles = getStyles();
  return (
    <View style={styles.modalContainer}>
      <View style={styles.card}>
        <Image source={GET_ICON_ALERT()} style={styles.icon} />
        <Text style={styles.titleAlert}> FUNCIONALIDADE INDISPONÍVEL </Text>
        <Text style={styles.textAlert}>
          {' '}
          A funcionalidade de ponto por reconhecimento facial está Indisponível
          para esse usuário. Para obter o acesso, entre em contato com o
          suporte.{' '}
        </Text>
      </View>
    </View>
  );
};

export default UnavailableFeature;
