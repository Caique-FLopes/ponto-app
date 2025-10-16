import React from 'react';
import {View} from 'react-native';
import {ICheckPoint} from '../../../commom/types/checkPoint';
import {Surface, Text} from 'react-native-paper';
import {getStyles} from '../styles';
import ScreenContainer from '../../../components/atoms/screenContainer';
import ContainedButton from '../../../components/atoms/containedButton';
import {CheckPointSteps} from '../types';

interface Props {
  resume: ICheckPoint | null;
  setCheckPointStep: (newStep: CheckPointSteps) => void;
}

export const CheckPointResumeScreen: React.FC<Props> = ({
  resume,
  setCheckPointStep,
}) => {
  const styles = getStyles();

  const formatTimeCheckPoint = (isoDate: string | null | undefined) => {
    if (!isoDate) return 'Não informado';

    try {
      const date = new Date(isoDate);
      return date
        .toLocaleString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'America/Sao_Paulo',
        })
        .replace(',', ' às');
    } catch {
      return 'Data inválida';
    }
  };

  const dateFormatted = formatTimeCheckPoint(resume?.time_check_point);

  return (
    <ScreenContainer style={styles.container}>
      <Text variant="titleLarge">Resumo do último registro:</Text>

      <Surface style={styles.resumeCard}>
        <View>
          <Text style={styles.title}>Registro:</Text>
          <Text style={styles.text}>{dateFormatted}</Text>
        </View>

        <View>
          <Text style={styles.title}>CPF do Colaborador:</Text>
          <Text style={styles.text}>
            {resume?.collaborator_cpf || 'Não informado'}
          </Text>
        </View>

        <View>
          <Text style={styles.title}>Tipo de Registro:</Text>
          <Text style={styles.text}>
            {resume?.recognition_type || 'Não informado'}
          </Text>
        </View>

        <View>
          <Text style={styles.title}>Tipo de Identificação:</Text>
          <Text style={styles.text}>
            {resume?.identifier_type === '01'
              ? 'Aplicativo Mobile'
              : 'Não informado'}
          </Text>
        </View>

        <View>
          <Text style={styles.title}>Tipo de Marcação:</Text>
          <Text style={styles.text}>
            {resume?.marking_type ? 'Offline' : 'Online'}
          </Text>
        </View>

        <View>
          <Text style={styles.title}>Latitude:</Text>
          <Text style={styles.text}>
            {resume?.loc_latitude || 'Não informado'}
          </Text>
        </View>

        <View>
          <Text style={styles.title}>Longitude:</Text>
          <Text style={styles.text}>
            {resume?.loc_longitude || 'Não informado'}
          </Text>
        </View>
      </Surface>

      <ContainedButton
        onPress={() => setCheckPointStep(CheckPointSteps.Apresentation)}>
        NOVO RECONHECIMENTO
      </ContainedButton>
    </ScreenContainer>
  );
};
