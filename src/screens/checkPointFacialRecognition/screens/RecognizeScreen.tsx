import React from 'react';
import {useFocusEffect} from '@react-navigation/native';
import CustomDialog from '../../../components/molecules/customDialog';
import {
  CheckPointDialogModes,
  CheckPointDialogProps,
  CheckPointSteps,
} from '../types';

import {cpfApplyMask} from '../../../commom/utils/masks';
import useRecognize from '../useRecognize';
import {Platform, Text, View} from 'react-native';
import {getStyles} from '../styles';
import FaceCapture from '@gryfo/gryfo-sdk/FaceCapture';
interface Props {
  handleCheckPoint: (toggleReconition: () => void) => void;
  handleRecognizedCpf: (cpf: string) => void;
  setCheckPointStep: (newStep: CheckPointSteps) => void;
}

const RecognizeScreen: React.FC<Props> = ({
  handleCheckPoint,
  handleRecognizedCpf,
}) => {
  const {
    dialogMode,
    message,
    handleDialogMode,
    startCamera,
    stopCamera,
    pauseRecognize,
    recognizedCpf,
    childRef,
    onUpdate,
    onError,
  } = useRecognize({handleRecognizedCpf});
  useFocusEffect(
    React.useCallback(() => {
      startCamera();
      return () => {
        stopCamera();
      };
    }, []),
  );
  const dialogProps: CheckPointDialogProps = {
    [CheckPointDialogModes.confirmation]: {
      visible: true,
      title: `Confirme o Ponto para o CPF: ${cpfApplyMask(
        recognizedCpf ?? '',
      )}`,
      content: 'Você tem certeza que deseja bater o ponto?',
      onClose: () => handleDialogMode(CheckPointDialogModes.closed),
      onCancel: () => {
        pauseRecognize();
        handleDialogMode(CheckPointDialogModes.closed);
      },
      onConfirm: () => {
        handleCheckPoint(pauseRecognize);
        handleDialogMode(CheckPointDialogModes.closed);
      },
    },
    [CheckPointDialogModes.closed]: {
      visible: false,
      title: '',
      content: '',
      onClose: () => {},
    },
  };
  const isIOS = Platform.OS === 'ios';
  const style = getStyles();
  return (
    <>
      {isIOS && (
        <View style={style.messageBox}>
          <Text style={style.messageText}>{message}</Text>
        </View>
      )}
      <FaceCapture ref={childRef} onUpdate={onUpdate} onError={onError} />
      <CustomDialog {...dialogProps[dialogMode]} />
    </>
  );
};

export default RecognizeScreen;
