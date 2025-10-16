import React, {useState, useEffect} from 'react';
import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import {createStyles} from './styles';
import checkPointService from '../../services/checkPointService';
import {AllCheckpointsByBaseDto} from '../../commom/types/checkPoint';
import {useAppSelector} from '../../store/hooks/useAppSelector';
import moment from 'moment';
import {Image} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {useAppTheme} from '../../theme/light';
import Toast from 'react-native-toast-message';
import {useAppDispatch} from '../../store/hooks/useAppDispatch';
import {
  hideGlobalLoading,
  showGlobalLoading,
} from '../../store/slices/globalLoading';
import DatePicker from '../../components/atoms/datePicker';

export default function CheckPointTableScreen() {
  const GET_ICON_CLOCK = () => require('../../assets/icons/icon-clock.png');
  const GET_ICON_TIME = () => require('../../assets/icons/icon-timesheet.png');
  const {loggedUser, selectedClientBase} = useAppSelector(state => state.auth);
  const theme = useAppTheme();
  const styles = createStyles(theme);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [batidas, setBatidas] = useState(0);
  const [allCheckPoints, setAllCheckPoints] = useState<
    AllCheckpointsByBaseDto[]
  >([]);
  const dispatch = useAppDispatch();

  const formatDate = (date: Date) => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear().toString();
    return `${day}/${month}/${year}`;
  };

  const formatHour = (dateString: string | null) => {
    if (!dateString) return 'Data não disponível';
    const date = new Date(dateString);
    return date.toLocaleString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'UTC',
    });
  };

  const fetchCheckPoints = async () => {
    dispatch(showGlobalLoading());
    try {
      const result = await checkPointService.getPoints({
        skip: 0,
        take: 50,
        baseId: selectedClientBase?.id ?? 0,
        date: formatDate(selectedDate),
        cpf: loggedUser?.cpf,
        withCheckpoint: false,
        withoutCheckpoint: false,
      });
      setAllCheckPoints(result);
      setBatidas(result[0].checkPoints.length);
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Não foi possível buscar os pontos',
      });
    } finally {
      dispatch(hideGlobalLoading());
    }
  };

  useEffect(() => {
    fetchCheckPoints();
  }, [selectedDate]);

  useFocusEffect(
    React.useCallback(() => {
      fetchCheckPoints();
      setSelectedDate(new Date());
    }, []),
  );

  const getCheckPoints = () => {
    let checkPointsFormatted =
      allCheckPoints[0]?.checkPoints?.map(item => {
        if (item.check_point_type_id === 6) return 'Justificado';
        if (item.check_point_type_id === 7) return 'Abonado';
        if (item.time_check_point) return formatHour(item.time_check_point);
        return '';
      }) || [];

    while (checkPointsFormatted.length < 4) {
      checkPointsFormatted.push('');
    }
    if (checkPointsFormatted.length % 2 !== 0) {
      checkPointsFormatted.push('');
    }

    return checkPointsFormatted;
  };

  const generateTitle = (index: number) => {
    const entryOrExit = index % 2 === 0 ? 'Entrada' : 'Saida';
    const number = Math.floor(index / 2) + 1;
    return `${number}º ${entryOrExit}`;
  };

  const Item = ({item, index}: {item: string; index: number}) => (
    <View style={styles.item}>
      <Text style={styles.title}>{generateTitle(index)}</Text>
      <Text style={styles.time}>{item || '--:--'}</Text>
    </View>
  );

  const buscarTotalHorasTrabalhadasDia = (horarios: any[]) => {
    if (!horarios || horarios.length === 0) return;
    let totalHoras = 0;

    for (let i = 0; i < horarios.length; i += 2) {
      if (horarios[i + 1]) {
        const entrada = horarios[i];
        const saida = horarios[i + 1];
        if (
          entrada.check_point_type_id === 6 ||
          entrada.check_point_type_id === 7 ||
          saida.check_point_type_id === 6 ||
          saida.check_point_type_id === 7
        )
          continue;

        const momentoEntrada = moment(entrada.time_check_point);
        const momentoSaida = moment(saida.time_check_point);
        const diffHoras = momentoSaida.diff(momentoEntrada, 'hours', true);
        totalHoras += diffHoras;
      }
    }

    const horas = Math.floor(totalHoras);
    const minutos = Math.round((totalHoras - horas) * 60);

    return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(
      2,
      '0',
    )}`;
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <DatePicker
          value={selectedDate}
          onChange={newDate => setSelectedDate(newDate ?? new Date())}
          showLabelInsideBox
        />

        <View style={styles.infoCardContainer}>
          <TouchableOpacity style={styles.pickerContainer}>
            <Text style={styles.pickerLabelFirst1}>{batidas}</Text>
            <Text style={styles.pickerLabel}>Total de batidas</Text>
            <Image
              source={GET_ICON_TIME()}
              style={styles.tabIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.pickerContainer}>
            <Text style={styles.pickerLabelFirst2}>
              {buscarTotalHorasTrabalhadasDia(allCheckPoints[0]?.checkPoints)}
            </Text>
            <Text style={styles.pickerLabel}>Horas Trabalhadas</Text>
            <Image
              source={GET_ICON_CLOCK()}
              style={styles.tabIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.listContainerTitle}>
          <Text style={styles.titleList}>Pontos Batidos no Dia</Text>
        </View>

        <View style={styles.listContainer}>
          <FlatList
            style={styles.flatlistBackground}
            data={getCheckPoints()}
            renderItem={({item, index}) => <Item item={item} index={index} />}
            keyExtractor={(item, index) => index.toString()}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </View>

        <View style={styles.listContainerBottom} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
