import {useCallback, useEffect, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {useAppSelector} from '../../store/hooks/useAppSelector';
import {checkPointMirrorService} from '../../services/checkPointMirrorService';
import contractService from '../../services/contractService';

import {Contract} from '../../commom/types/contract';
import {
  CheckPointMirrorDTO,
  CheckpointMirrorResponse,
} from '../../commom/types/checkPointMirror';
import {AgendaItem} from './types';

function getMonthDateRangeFromString(dateString: string) {
  const date = new Date(dateString);
  const start = new Date(date.getFullYear(), date.getMonth(), 1);
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0);

  return {
    startDate: start.toISOString().substring(0, 10),
    endDate: end.toISOString().substring(0, 10),
  };
}

function formatToAgendaItems(mirrors: CheckpointMirrorResponse): AgendaItem[] {
  return mirrors.workDayData
    .map(workDayData => ({
      title: workDayData.date,
      data: workDayData.checkpoints.map(cp => {
        const date = new Date(cp.date);
        return {
          hour: `${String(date.getUTCHours()).padStart(2, '0')}:${String(
            date.getUTCMinutes(),
          ).padStart(2, '0')}`,
          duration: '',
          title: '',
          raw: cp,
        };
      }),
    }))
    .filter(item => item.data.length > 0);
}

export function useCheckPointMirror() {
  const today = new Date().toISOString().substring(0, 10);

  const auth = useAppSelector(state => state.auth);
  const collaborator = useAppSelector(state => state.collaborator);
  const baseId = auth.selectedClientBase?.id || 0;

  const [day, setDay] = useState(today);
  const [selectedDay, setSelectedDay] = useState(today);
  const [contracts, setContracts] = useState<Contract[] | null>(null);
  const [contractSelected, setContractSelected] = useState<Contract | null>(
    null,
  );
  const [mirror, setMirror] = useState<CheckpointMirrorResponse | null>(null);
  const [itensMirror, setItensMirror] = useState<AgendaItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadContracts = async () => {
      if (!collaborator.logged?.id) return;

      const response = await contractService.getContractsFindByCollaboratorId(
        collaborator.logged.id,
      );
      const contratos = response[0]?.contracts || [];
      setContracts(contratos);

      if (contratos.length > 0) {
        setContractSelected(contratos[0]);
      }
    };

    loadContracts();
  }, [collaborator.logged?.id]);

  useFocusEffect(
    useCallback(() => {
      if (contractSelected) {
        loadMirror(contractSelected, day);
      }
    }, [contractSelected, day]),
  );

  const loadMirror = async (contract: Contract, referenceDay: string) => {
    setLoading(true);
    try {
      const {startDate, endDate} = getMonthDateRangeFromString(referenceDay);

      const payload: CheckPointMirrorDTO = {
        baseId,
        contractIds: [contract.id],
        collaboratorCpf: collaborator.logged?.collaborator_cpf || '',
        startDate,
        endDate,
      };

      const response = await checkPointMirrorService.getAll(payload);
      setMirror(response);
      console.log(response);
      console.log(itensMirror);
      setItensMirror(formatToAgendaItems(response));
    } catch (error) {
      console.error('Erro ao carregar o espelho de ponto:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectContract = (
    value: Contract,
    referenceDay: string = today,
  ) => {
    setContractSelected(value);
    setDay(referenceDay);
    loadMirror(value, referenceDay);
  };

  const onMonthChange = (dateString: string) => {
    setDay(dateString);
    if (contractSelected) loadMirror(contractSelected, dateString);
  };

  const dadosDoDia = itensMirror.find(item => item.title === selectedDay);
  const workDayDetail = mirror?.workDayData.find(
    item => item.date === selectedDay,
  );

  return {
    contracts,
    contractSelected,
    handleSelectContract,
    day,
    selectedDay,
    setSelectedDay,
    dadosDoDia,
    workDayDetail,
    mirror,
    loading,
    onMonthChange,
  };
}
