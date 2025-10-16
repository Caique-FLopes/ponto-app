import React from 'react';
import ScreenContainer from '../../components/atoms/screenContainer';
import {Image, Keyboard, View} from 'react-native';
import {getStyles} from './styles';
import useCheckPoint from './useCheckPoint';
import CustomDialog from '../../components/molecules/customDialog';
import {CheckPointDialogModes, CheckPointDialogProps} from './types';
import {CheckPointResume} from '././CheckPointResume';
import ContainedButton from '../../components/atoms/containedButton';
import OutlinedInput from '../../components/atoms/outlinedInput';

const GET_ICON_CLOCK = () => require('../../assets/icons/icon-clock.png');

export default function CheckPointScreen() {
  const {
    cpfValue,
    dialogMode,
    checkPointResume,
    handleCpfValue,
    handleCheckPoint,
    handleOpenConfirmationDialog,
    handleCloseDialog,
  } = useCheckPoint();

  const styles = getStyles();

  const dialogProps: CheckPointDialogProps = {
    [CheckPointDialogModes.confirmation]: {
      visible: true,
      title: 'Confirme o Ponto',
      content: 'Você tem certeza que deseja bater o ponto?',
      onClose: handleCloseDialog,
      onCancel: handleCloseDialog,
      onConfirm: () => {
        handleCloseDialog();
        handleCheckPoint();
      },
    },
    [CheckPointDialogModes.resume]: {
      visible: true,
      title: 'Detalhes do Ponto',
      content: <CheckPointResume resume={checkPointResume} />,
      onClose: handleCloseDialog,
      onCancel: handleCloseDialog,
      cancelButtonText: 'FECHAR',
    },
    [CheckPointDialogModes.closed]: {
      visible: false,
      title: '',
      content: '',
      onClose: () => {},
    },
  };

  return (
    <ScreenContainer style={styles.container}>
      <Image source={GET_ICON_CLOCK()} style={styles.iconClock} />
      <View style={styles.inputContainer}>
        <OutlinedInput
          onChangeText={handleCpfValue}
          value={cpfValue}
          label="CPF"
          keyboardType="numeric"
          returnKeyType="done"
          returnKeyLabel='Ok'
          onSubmitEditing={Keyboard.dismiss}
          disabled
        />
        <ContainedButton onPress={handleOpenConfirmationDialog} disabled>
          BATER PONTO
        </ContainedButton>
      </View>
      <CustomDialog {...dialogProps[dialogMode]} />
    </ScreenContainer>
  );
}
