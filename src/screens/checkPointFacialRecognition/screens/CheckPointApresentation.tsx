import React from 'react';
import {getStyles} from '../styles';
import {Text} from 'react-native-paper';
import {Image, ScrollView, View} from 'react-native';
import ContainedButton from '../../../components/atoms/containedButton';
import {CheckPointSteps} from '../types';
import checkPointService from '../../../services/checkPointService';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';

const GET_ICON_FACIAL_RECOGNITION = () =>
  require('../../../assets/icons/icon-facial-recognition.png');

interface Props {
  setCheckPointStep: (newStep: CheckPointSteps) => void;
}

const CheckPointApresentation: React.FC<Props> = ({setCheckPointStep}) => {
  const styles = getStyles();
  const insets = useSafeAreaInsets();

  const handleStartRecognize = () => {
    setCheckPointStep(CheckPointSteps.Recognize);
  };

  return (
    <SafeAreaView style={styles.modalContainer} edges={['bottom', 'left', 'right']}>
      <ScrollView
        style={styles.scrollApresentation}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View style={styles.card}>
          <Image source={GET_ICON_FACIAL_RECOGNITION()} style={styles.icon} />
          <Text style={styles.titleAlert}>Atenção!</Text>

          <View style={styles.tip}>
            <Text style={styles.textAlert}>
              <Text style={styles.boldText}>Iluminação adequada:</Text>{' '}
              Certifique-se de estar em um ambiente bem iluminado, evitando luz
              forte atrás de você (como janelas).
            </Text>
          </View>

          <View style={styles.tip}>
            <Text style={styles.textAlert}>
              <Text style={styles.boldText}>
                Posicione o rosto corretamente:
              </Text>{' '}
              Mantenha o rosto centralizado na câmera, olhando diretamente para
              ela.
            </Text>
          </View>

          <View style={styles.tip}>
            <Text style={styles.textAlert}>
              <Text style={styles.boldText}>Evite acessórios:</Text> Óculos
              escuros, bonés ou máscaras podem dificultar o reconhecimento.
            </Text>
          </View>

          <View style={styles.tip}>
            <Text style={styles.textAlert}>
              <Text style={styles.boldText}>Câmera limpa:</Text> Verifique se a
              lente da câmera está limpa e sem obstruções.
            </Text>
          </View>

          <View style={styles.tip}>
            <Text style={styles.textAlert}>
              <Text style={styles.boldText}>Evite movimento:</Text> Fique parado
              por alguns segundos durante a verificação.
            </Text>
          </View>
          <ContainedButton onPress={handleStartRecognize}>
            REALIZAR RECONHECIMENTO
          </ContainedButton>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CheckPointApresentation;
