import {useState} from 'react';
import {useAppSelector} from '../../store/hooks/useAppSelector';
import {useAppDispatch} from '../../store/hooks/useAppDispatch';
import {
  CheckPointIdentifierType,
  CheckPointMarkingTypes,
  CheckPointRegisterTypes,
  ICheckPoint,
} from '../../commom/types/checkPoint';
import {DocTypes} from '../../commom/types/legalPerson';
import {
  showGlobalLoading,
  hideGlobalLoading,
} from '../../store/slices/globalLoading';
import Toast from 'react-native-toast-message';
import {CheckPointSteps} from './types';
import {
  getSplitedDateString,
  timeZoneOffsetToTime,
} from '../../commom/utils/functions';
import {getCheckPointByResponse} from '../../commom/adapters/checkPoint';
import {removeSpecialCharsMask} from '../../commom/utils/masks';
import {
  requestLocationPermission,
  checkLocationPermission,
} from '../../commom/utils/permissions';
import Geolocation from 'react-native-geolocation-service';
import {CreateCheckpointUseCase} from '../../domain/checkpoint/usecase/CreateCheckpointUseCase';
import {
  GeoCheckpoint,
  InfosCheckpoint,
} from '../../commom/types/Checkpoint/OfflineCheckpoint';
import {CheckpointEntity} from '../../domain/checkpoint/entities/CheckpointEntity';
import { SyncManager } from '../../infra/sync/SyncManager';
import {registerAllSyncUnits} from '../../setup/registerAllSyncUnits';

const useCheckPoint = () => {

  const dispatch = useAppDispatch();
  const company = useAppSelector(
    state => state.collaborator.logged?.company_cnpj,
  );
  const base = useAppSelector(state => state.auth.selectedClientBase);
  const userCPF = useAppSelector(state => state.auth.loggedUser?.cpf);
  const roles = useAppSelector(state => state.auth.loggedUser?.roles);
  const isCollector = roles?.includes('collector');

  const [checkPointResume, setCheckPointResume] = useState<ICheckPoint | null>(
    null,
  );
  const [recognizedCpf, setRecognizedCpf] = useState<string | null>(null);
  const [checkPointStep, setCheckpointStep] = useState<CheckPointSteps>(
    CheckPointSteps.Apresentation,
  );
  const handleRecognizedCpf = (cpf: string) => {
    setRecognizedCpf(cpf || null);
  };

  const getTimeZoneValue = () => {
    const offset = new Date().getTimezoneOffset();

    return timeZoneOffsetToTime(offset);
  };

  const getFormatedTime = () => {
    const date = new Date();

    const {year, month, day, hours, minutes, seconds} =
      getSplitedDateString(date);

    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}Z`;
  };

  const handleCheckPoint = async (toggleRecognizePause: () => void) => {
    try {
      if (!recognizedCpf) throw new Error();
      dispatch(showGlobalLoading());
      await requestLocationPermission();
      const hasPermission = await checkLocationPermission();
      if (!hasPermission) {
        Toast.show({
          type: 'error',
          text1: 'Permissão de localização negada',
          text2: 'Ative a permissão para marcar o ponto',
        });
        toggleRecognizePause();
        return;
      }

      const cpfValueWithoutMask = removeSpecialCharsMask(recognizedCpf);
      if (userCPF !== cpfValueWithoutMask && !isCollector) {
        Toast.show({
          type: 'error',
          text1: 'CPF informado deve ser o mesmo do usuário',
        });
        toggleRecognizePause();
        return;
      }
      if (!company && !isCollector) {
        Toast.show({
          type: 'error',
          text1: 'Usuário não cadastrado como funcionário',
          text2: 'Solicite o cadastro ao seu gestor',
        });
        toggleRecognizePause();
        return;
      }
      if (!base && !isCollector) {
        Toast.show({
          type: 'error',
          text1: 'Base não selecionada',
          text2: 'Selecione uma base para continuar',
        });
        toggleRecognizePause();
        return;
      }
      const infosCheckpoint: InfosCheckpoint = {
        collaborator_cpf: cpfValueWithoutMask,
        time_check_point: getFormatedTime(),
        register_type: CheckPointRegisterTypes['REP-P'],
        identifier_type: CheckPointIdentifierType.app,
        marking_type: CheckPointMarkingTypes.online,
        data_image: null,
        device: isCollector ? 'app-collector' : 'app-individual',
        recognition_type: 'Facial',
        time_zone_check_point: getTimeZoneValue(),
        employer_identification: company || '',
        employer_identification_type: DocTypes.cnpj,
        client_base_id: base ? base.id : 0,
        isSync: false,
      };
      Geolocation.getCurrentPosition(
        async position => {
          try {
            const geoCheckpoint: GeoCheckpoint = {
              loc_latitude: position.coords.latitude.toString(),
              loc_longitude: position.coords.longitude.toString(),
              loc_speed: position.coords.speed || 0,
              loc_timestamp: position.timestamp.toString(),
            };

            const payload: CheckpointEntity = {
              ...infosCheckpoint,
              ...geoCheckpoint,
              id: undefined,
              isSync: false,
            };

            const response = await CreateCheckpointUseCase.execute(payload);
            registerAllSyncUnits();
            await SyncManager.start();

            const checkPointResume = getCheckPointByResponse(response);
            setCheckPointResume(checkPointResume);
            setCheckpointStep(CheckPointSteps.Resume);
          } catch (error) {
            console.error('Erro ao marcar ponto com geolocalização:', error);
            setCheckpointStep(CheckPointSteps.Apresentation);
            setCheckpointStep(CheckPointSteps.Apresentation);
            toggleRecognizePause();
            Toast.show({
              type: 'error',
              text1: 'Não foi possível marcar o ponto',
            });
          } finally {
            dispatch(hideGlobalLoading());
          }
        },
        async () => {
          try {
            const payload: CheckpointEntity = {
              ...infosCheckpoint,
              loc_latitude: '0',
              loc_longitude: '0',
              loc_speed: 0,
              loc_timestamp: new Date().toISOString(),
              id: undefined,
              isSync: false,
            };

            const response = await CreateCheckpointUseCase.execute(payload);
            const checkPointResume = getCheckPointByResponse(response);
            setCheckPointResume(checkPointResume);
            setCheckpointStep(CheckPointSteps.Resume);
          } catch (error) {
            console.error('Erro ao marcar ponto sem geolocalização:', error);
            console.log(setRecognizedCpf(null), toggleRecognizePause());
            Toast.show({
              type: 'error',
              text1: 'Não foi possível marcar o ponto',
            });
          } finally {
            dispatch(hideGlobalLoading());
          }
        },
        {
          timeout: 2000,
        },
      );
    } catch (error) {
      dispatch(hideGlobalLoading());
      setRecognizedCpf(null);
      toggleRecognizePause();
      Toast.show({
        type: 'error',
        text1: 'Não foi possível marcar o ponto',
      });
    }
  };

  return {
    recognizedCpf,
    checkPointResume,
    checkPointStep,
    handleCheckPoint,
    handleRecognizedCpf,
    setCheckpointStep,
  };
};

export default useCheckPoint;
