import React, {useState, useRef} from 'react';
import {
  checkCameraPermission,
  requestCameraPermission,
} from '../../commom/utils/permissions';
import {CheckPointDialogModes, CheckPointSteps} from './types';

interface Params {
  handleRecognizedCpf: (cpf: string) => void;
}

const useRecognize = ({handleRecognizedCpf}: Params) => {
  const [dialogMode, setDialogMode] = useState<CheckPointDialogModes>(
    CheckPointDialogModes.closed,
  );
  const handleDialogMode = (mode: CheckPointDialogModes) => setDialogMode(mode);

  const [childRef] = useState<any>(React.createRef());
  const [recognizedCpf, setRecognizedCpf] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const togglePaused = useRef(false);

  async function startCamera() {
    setMessage('');
    await loadCamera();
    createCamera();
  }

  function stopCamera() {
    if (childRef.current) {
      childRef.current.stopCam();
    }
  }

  function createCamera() {
    childRef.current.createCam();
  }

  async function loadCamera() {
    await requestCameraPermission();
    const isWithCameraPermission = await checkCameraPermission();
    if (!isWithCameraPermission) {
      setMessage('Permissão da câmera necessária');
    }
    togglePaused.current = false;
  }

  function onError(data: any) {
    if (data.message) {
      setMessage(data.message);
      setRecognizedCpf('');
    }
  }

  function onUpdate(data: any) {
    if (data.status === 'success') {
      pauseRecognize();
      handleDialogMode(CheckPointDialogModes.confirmation);
      handleRecognizedCpf(data.external_ids[0]);
      setRecognizedCpf(data.external_ids[0]);
      return;
    }
    if (data.message) {
      updateMessages(data);
    } else {
      setMessage('Aguarde');
    }
  }

  function updateMessages(data: any) {
    let text = '';
    switch (data.status) {
      case 'not_authenticated':
        text = 'Autenticação necessária';
        break;
      case 'no_persons_registered':
        text = 'Não há pessoas Registradas';
        break;
      case 'success':
        text = 'Reconhecido:';
        data.external_ids.forEach((externalId: string, index: number) => {
          text += ` ${index}° ${externalId}.`;
        });
        text += `\nTempo: ${data.recognize_time}ms`;
        break;
      case 'not_recognized':
        if (
          data.message != 'Imagem de baixa qualidade' &&
          data.message != 'Nenhuma face detectada'
        ) {
          text = 'Face não reconhecida';
        } else {
          text = '';
        }
        break;
      case 'timeout':
        text = 'Tempo limite esgotado, feche a câmera';
        break;
      default:
        text = data.message;
    }
    setMessage(text);
  }

  function pauseRecognize() {
    if (togglePaused.current) {
      childRef.current.resumeRec();
      togglePaused.current = false;
    } else {
      childRef.current.pauseRec();
      togglePaused.current = true;
    }
  }
  return {
    startCamera,
    stopCamera,
    pauseRecognize,
    recognizedCpf,
    childRef,
    onUpdate,
    onError,
    handleDialogMode,
    dialogMode,
    message,
  };
};

export default useRecognize;
