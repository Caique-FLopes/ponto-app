import {useCallback, useState} from 'react';
import {useAppSelector} from '../../store/hooks/useAppSelector';
import {useAppDispatch} from '../../store/hooks/useAppDispatch';
import {
  CheckPointDTO,
  CheckPointIdentifierType,
  CheckPointMarkingTypes,
  CheckPointRegisterTypes,
  ICheckPoint,
  GeoCheckPointDTO,
} from '../../commom/types/checkPoint';
import {DocTypes} from '../../commom/types/legalPerson';
import checkPointService from '../../services/checkPointService';
import Geolocation from 'react-native-geolocation-service';
import {
  showGlobalLoading,
  hideGlobalLoading,
} from '../../store/slices/globalLoading';
import {
  requestLocationPermission,
  checkLocationPermission,
} from '../../commom/utils/permissions';
import Toast from 'react-native-toast-message';
import {CheckPointDialogModes} from './types';
import {
  getSplitedDateString,
  timeZoneOffsetToTime,
} from '../../commom/utils/functions';
import {getCheckPointByResponse} from '../../commom/adapters/checkPoint';
import {cpfApplyMask, removeSpecialCharsMask} from '../../commom/utils/masks';

const useCheckPoint = () => {
  const dispatch = useAppDispatch();
  const company = useAppSelector(
    state => state.collaborator.logged?.company_cnpj,
  );
  const userCpf = useAppSelector(state => state.auth.loggedUser?.cpf);
  const base = useAppSelector(state => state.auth.selectedClientBase);

  const [cpfValue, setCpfValue] = useState('');
  const [dialogMode, setDialogMode] = useState<CheckPointDialogModes>(
    CheckPointDialogModes.closed,
  );

  const [checkPointResume, setCheckPointResume] = useState<ICheckPoint>();

  const handleCpfValue = (value: string) => {
    setCpfValue(cpfApplyMask(value));
  };

  const handleOpenConfirmationDialog = () =>
    setDialogMode(CheckPointDialogModes.confirmation);

  const handleOpenResumeDialog = () =>
    setDialogMode(CheckPointDialogModes.resume);

  const handleCloseDialog = () => setDialogMode(CheckPointDialogModes.closed);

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

  const handleCheckPoint = async () => {
    try {
      dispatch(showGlobalLoading());
      await requestLocationPermission();
      const hasPermission = await checkLocationPermission();
      if (!hasPermission) {
        Toast.show({
          type: 'error',
          text1: 'Permissão de localização negada',
          text2: 'Ative a permissão para marcar o ponto',
        });
        return;
      }

      const cpfValueWithoutMask = removeSpecialCharsMask(cpfValue);
      if (userCpf !== cpfValueWithoutMask) {
        Toast.show({
          type: 'error',
          text1: 'CPF informado deve ser o mesmo do usuário',
        });
        return;
      }
      if (!company) {
        Toast.show({
          type: 'error',
          text1: 'Usuário não cadastrado como funcionário',
          text2: 'Solicite o cadastro ao seu gestor',
        });
        return;
      }

      const commomPayload: CheckPointDTO = {
        collaborator_cpf: cpfValueWithoutMask,
        time_check_point: getFormatedTime(),
        register_type: CheckPointRegisterTypes['REP-P'],
        identifier_type: CheckPointIdentifierType.app,
        marking_type: CheckPointMarkingTypes.online,
        time_zone_check_point: getTimeZoneValue(),
        employer_identification: company || '',
        employer_identification_type: DocTypes.cnpj,
        client_base_id: base ? base.id : 0,
      };

      Geolocation.getCurrentPosition(
        async position => {
          try {
            const payload: GeoCheckPointDTO = {
              ...commomPayload,
              loc_latitude: position.coords.latitude.toString(),
              loc_longitude: position.coords.longitude.toString(),
              loc_speed: position.coords.speed || 0,
              loc_timestamp: position.timestamp.toString(),
            };

            const response = await checkPointService.postCheckpoint(payload);

            const checkPointResume = getCheckPointByResponse(response);
            setCheckPointResume(checkPointResume);
            handleOpenResumeDialog();
            setCpfValue('');
          } catch (error) {
            Toast.show({
              type: 'error',
              text1: 'Não foi possível marcar o ponto',
            });
          } finally {
            dispatch(hideGlobalLoading());
          }
        },
        async getLocationError => {
          try {
            const response = await checkPointService.postCheckpoint(
              commomPayload,
            );
            const checkPointResume = getCheckPointByResponse(response);

            setCheckPointResume(checkPointResume);
          } catch (error) {
            Toast.show({
              type: 'error',
              text1: 'Não foi possível marcar o ponto',
            });
          } finally {
            dispatch(hideGlobalLoading());
          }
        },
      );
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Não foi possível marcar o ponto',
      });
    }
  };

  return {
    cpfValue,
    dialogMode,
    checkPointResume,
    handleCpfValue,
    handleCheckPoint,
    handleOpenConfirmationDialog,
    handleCloseDialog,
  };
};

export default useCheckPoint;
