import {View} from 'react-native';
import {Text} from 'react-native-paper';
import {getStyles} from './styles';

interface Props {
  label: string;
  value: string;
  largeValue?: boolean;
}

const ProfileInfo: React.FC<Props> = ({label, value, largeValue}) => {
  const styles = getStyles();
  return (
    <View style={styles.infoItemContainer}>
      <Text style={styles.labelInfo}>{label}</Text>
      <Text style={[styles.valueInfo, largeValue && styles.valueInfoLarge]}>
        {value}
      </Text>
    </View>
  );
};

export default ProfileInfo;
