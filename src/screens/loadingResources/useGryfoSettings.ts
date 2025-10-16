import {useAppSelector} from '../../store/hooks/useAppSelector';
import {useState, useCallback} from 'react';
import {ProgressMessages} from './constants';
import GryfoLib from '@gryfo/gryfo-sdk';
import {NativeEventEmitter} from 'react-native';
import {getClientBaseRegisterOnKeychain} from '../../store/slices/auth/thunks';
import {useAppDispatch} from '../../store/hooks/useAppDispatch';
import gryfoLoginService from '../../services/gryfoAuthService';
import {setClientBaseRegisterOnKeychain} from '.././../store/slices/auth/thunks';

const useGryfoSettings = () => {
  const [progressMessage, setProgressMessage] = useState<ProgressMessages>(
    ProgressMessages.SETTING_CONFIG,
  );
  const dispatch = useAppDispatch();
  const loggedUser = useAppSelector(state => state.auth.loggedUser);
  const selectedClientBase = useAppSelector(
    state => state.auth.selectedClientBase,
  );

  async function getToken() {
    try {
      const gryfoResponse = await gryfoLoginService.authenticate({
        username: process.env.USER_GRYFO || '',
        password: process.env.PASSWORD_GRYFO || '',
        company_external_id: selectedClientBase?.register?.toString() || '',
      });

      const gryfoToken = gryfoResponse.token;
      return gryfoToken;
    } catch (error) {
      console.log(error);
    }
  }

  async function checkIsAuthenticated() {
    try {
      let response = await GryfoLib.checkIsAuthenticated();
      const parsedResponse = JSON.parse(response);
      return parsedResponse;
    } catch (error) {
      console.log(error);
    }
  }

  async function authenticate() {
    try {
      const gryfoToken = await getToken();
      if (!gryfoToken)
        throw new Error('Não foi possivel encontrar token na gryfo');

      const response = await GryfoLib.authenticate(gryfoToken);
      const parsedResponse = JSON.parse(response);
      dispatch(
        setClientBaseRegisterOnKeychain({
          clientBaseRegister: selectedClientBase?.register || '',
        }),
      );
      return parsedResponse;
    } catch (error) {
      console.log(error);
    }
  }

  async function revoke() {
    try {
      await GryfoLib.revoke();
    } catch (error) {
      console.log(error);
    }
  }

  async function getSettings() {
    try {
      await GryfoLib.getSettings();
    } catch (error) {
      console.log(error);
    }
  }

  async function setSettings() {
    let jsonData = JSON.stringify({
      defaultCamera: 0, // (0 - frontal|1 - traseira)
      timeToNewRecognize: 0, // (02-05)
      activeLivenessEnabled: false, // (true|false)
      livenessEnabled: false, // (true|false)
      livenessBrightnessDisabled: true, // (true|false)
      showMaskHelp: true, // (true|false) Automaticamente ativa se livenessEnabled = true
      embedderVersion: 'v3', // (v2|v3)
      auditEnabled: false, // (true|false)
      auditsNeedConfirmation: false, // (true|false)
      livenessBlockTime: 30, // (Int)
      livenessBlockTimeIncrement: 5, //(Int)
      temporaryRegisterDays: 30, // (Int)
      periodicSyncEnabled: false, //(true|false)
    });
    try {
      let response = await GryfoLib.setSettings(jsonData);
      const parsedResponse = JSON.parse(response);
      console.log(parsedResponse);
      return parsedResponse;
    } catch (error) {
      console.log(error);
    }
  }

  const synchronizeValidated = useCallback((): Promise<boolean> => {
    setProgressMessage(ProgressMessages.SYNCING);

    const emitter = new NativeEventEmitter(GryfoLib);
    return new Promise(resolve => {
      const sub = emitter.addListener('EventSync', raw => {
        const evt = JSON.parse(raw);
        let msg = '';

        switch (evt.status) {
          case 'sync_in_progress':
            msg = `Baixando: ${evt.number_of_already_synced_persons}/${evt.total_synced_persons} (${evt.sync_progress}%)`;
            break;
          case 'saving':
          case 'sync_saving':
            msg = `Salvando: ${evt.number_of_already_synced_persons}/${evt.total_synced_persons} (${evt.sync_progress}%)`;
            break;
          case 'sync_connection_retry':
          case 'building_person_database':
          case 'sync_loading_cache':
            msg = evt.message;
            break;
          case 'sync_finished':
            msg = 'Sincronização concluída com sucesso!';
            break;
          case 'sync_error':
            msg = `Erro de sincronização: ${evt.message}`;
            break;
          default:
            msg = evt.message;
        }

        setProgressMessage(msg);

        if (evt.status === 'sync_finished') {
          sub.remove();
          resolve(true);
        } else if (evt.status === 'sync_error') {
          sub.remove();
          resolve(false);
        }
      });
    });
  }, []);

  async function downloadWeights() {
    setProgressMessage(ProgressMessages.DOWNLOADING);
    console.log(loggedUser);
    const eventEmitter = new NativeEventEmitter(GryfoLib);
    eventEmitter.addListener('EventDownloadStatus', event => {
      const eventObject = JSON.parse(event);
      console.log(eventObject.message);
      if (eventObject.progress) {
        console.log(eventObject.progress);
      } else {
        console.log(0);
      }
    });

    try {
      const response = await GryfoLib.downloadStatus();
      const parsedResponse = JSON.parse(response);
      console.log(parsedResponse);
      return parsedResponse;
    } catch (error) {
      const errorObject = 'error';
      console.log(errorObject);
    }
  }

  async function synchronizeByUserType() {
    const isCollector = loggedUser?.roles?.includes('collector');
    if (isCollector) {
      return await GryfoLib.synchronize_all();
    } else {
      return await GryfoLib.synchronize_external_ids([loggedUser?.cpf]);
    }
  }

  const dispatchGryfoSettings = useCallback(async (): Promise<boolean> => {
    try {
      await setSettings();
      const stored = await getClientBaseRegisterOnKeychain();
      if (stored !== selectedClientBase?.register) {
        await revoke();
      }
      const isAuth = await checkIsAuthenticated();
      if (!isAuth?.is_authenticated) {
        const ok = await authenticate();
        if (!ok) throw new Error('Falha na autenticação Gryfo');
      }
      await getSettings();
      const dl = await downloadWeights();
      if (dl?.status !== 'success') {
        throw new Error('Falha no download de pesos');
      }
      console.log('Chamando sincronização por tipo de usuário', {loggedUser});
      await synchronizeByUserType();
      console.log(
        'Usuários já registrados:',
        await GryfoLib.getAlreadyRegistered(),
      );
      return true;
    } catch (err) {
      console.error('dispatchGryfoSettings recebeu erro:', err);
      return false;
    }
  }, [
    selectedClientBase,
    setSettings,
    getClientBaseRegisterOnKeychain,
    revoke,
    checkIsAuthenticated,
    authenticate,
    getSettings,
    downloadWeights,
    synchronizeByUserType,
  ]);

  return {
    progressMessage,
    dispatchGryfoSettings,
    synchronizeByUserType,
  };
};

export default useGryfoSettings;
