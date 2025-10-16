import React, {useState} from 'react';
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
  Image,
  Linking,
} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import {createStyles} from './styles';
import justificationService from '../../services/justificationService';
import {JustificationRequestResponse} from '../../commom/types/justification';
import {useAppSelector} from '../../store/hooks/useAppSelector';
import {useFocusEffect} from '@react-navigation/native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useAppTheme} from '../../theme/light';
import Toast from 'react-native-toast-message';
import {useAppDispatch} from '../../store/hooks/useAppDispatch';
import {
  hideGlobalLoading,
  showGlobalLoading,
} from '../../store/slices/globalLoading';

export default function JustificationTableScreen() {
  const GET_ICON_CLOCK = () => require('../../assets/icons/icon-clock.png');
  const GET_ICON_TIME = () => require('../../assets/icons/icon-timesheet.png');

  const {loggedUser} = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();
  const [justification, setJustification] = useState(0);
  const theme = useAppTheme();
  const styles = createStyles(theme);
  const base = useAppSelector(state => state.auth.selectedClientBase);

  const [allJustification, setAllJustification] = useState<
    JustificationRequestResponse[]
  >([]);
  const [approvedJustifications, setApprovedJustifications] =
    useState<number>(0);

  const fetchJustification = async () => {
    dispatch(showGlobalLoading());
    try {
      const result = await justificationService.getJustification(
        loggedUser?.cpf ?? '',
        base ? base.id : 0,
      );
      setAllJustification(result);
      setJustification(result.length);
      const approved = result.filter(item => item.status === 'APPROVED');
      setApprovedJustifications(approved.length);
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Não foi possível buscar as solicitações',
      });
    } finally {
      dispatch(hideGlobalLoading());
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchJustification();
    }, []),
  );

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Data não disponível';

    const date = new Date(dateString);

    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      timeZone: 'UTC',
    });
  };

  const formatDateHour = (dateString: string | null) => {
    if (!dateString) return 'Data não disponível';

    const date = new Date(dateString);

    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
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

  const Item = ({
    item,
    index,
  }: {
    item: JustificationRequestResponse;
    index: number;
  }) => {
    let file: string = '';
    file = typeof item.files === 'string' ? item.files : '';
    let cutFile: string =
      file
        .replace(/(^"|"$)/g, '')
        .split('/')
        .pop() || '';

    const getStatusIconAndColor = (status: string) => {
      switch (status) {
        case 'APPROVED':
          return {text: 'Aprovado', color: '#4CAF50'};
        case 'REJECTED':
          return {text: 'Recusado', color: '#CF6679'};
        default:
          return {text: 'Pendente', color: '#FFC107'};
      }
    };

    const {text, color} = getStatusIconAndColor(item.status);
    const newCreateRequests = item.updateRequests.filter(
      req => req.update_type === 'CREATE',
    );
    const newEditTimeRequests = item.updateRequests.filter(
      req => req.update_type === 'EDIT_TIME',
    );
    const newDeleteTimeRequests = item.updateRequests.filter(
      req => req.update_type === 'REMOVE_CHECKPOINT',
    );
    const justificationScope = item.scope;

    return (
      <View style={styles.item}>
        <Text style={styles.itemText}>{`ID da justificativa: ${item.id}`}</Text>
        <Text
          style={
            styles.itemText
          }>{`Tipo de justificativa: ${item.reasoning.name}`}</Text>
        <Text style={styles.itemText}>
          {'Status: '}
          <Text style={{color: color}}>{text}</Text>
        </Text>
        {justificationScope === 'MULTIPLE_DAYS' &&
          item.updateRequests &&
          item.updateRequests.length > 0 && (
            <Text style={styles.itemText}>
              {`Datas da Justificativa: `}
              {
                (() => {
                  const distinctDates: any[] = [];

                  item.updateRequests.forEach(update => {
                    const dateOnly = new Date(update.new_time);
                    const formattedDate = formatDate(dateOnly);
                    if (!distinctDates.some(date => date === formattedDate)) {
                      distinctDates.push(formattedDate);
                    }
                  });

                  distinctDates.sort((a, b) => {
                    const dateA = new Date(a.split('/').reverse().join('-'));
                    const dateB = new Date(b.split('/').reverse().join('-'));
                    return dateA - dateB;
                  });

                  if (distinctDates.length > 1) {
                    return (
                      <Text style={styles.itemText}>
                        {`${distinctDates[0]} à ${
                          distinctDates[distinctDates.length - 1]
                        }`}
                      </Text>
                    );
                  } else {
                    return (
                      <Text style={styles.itemText}>{distinctDates[0]}</Text>
                    );
                  }
                })()
              }
            </Text>
          )}

        {justificationScope !== 'MULTIPLE_DAYS' && (
          <Text style={styles.itemText}>
            {`Data da Justificativa: ${formatDate(item.justification_date)}`}
          </Text>
        )}
        <Text style={styles.itemText}>{`Descrição: ${item.description}`}</Text>
        {newCreateRequests.length > 0 &&
          justificationScope !== 'WHOLE_DAY' &&
          justificationScope !== 'MULTIPLE_DAYS' && (
            <View>
              <Text style={styles.itemText}>
                Novo(s) registro(s):{' '}
                {newCreateRequests.map((req, reqIndex) => (
                  <Text key={reqIndex} style={styles.itemText}>
                    {`${formatHour(req.new_time)}${
                      reqIndex < newCreateRequests.length - 1 ? ' - ' : ''
                    }`}
                  </Text>
                ))}
              </Text>
            </View>
          )}
        {newEditTimeRequests.length > 0 &&
          justificationScope !== 'WHOLE_DAY' &&
          justificationScope !== 'MULTIPLE_DAYS' && (
            <View>
              <Text style={styles.itemText}>
                Registro(s) alterado(s):{' '}
                {newEditTimeRequests.map((req, reqIndex) => (
                  <Text key={reqIndex} style={styles.itemText}>
                    {`${formatHour(req.new_time)}${
                      reqIndex < newEditTimeRequests.length - 1 ? ' - ' : ''
                    }`}
                  </Text>
                ))}
              </Text>
            </View>
          )}
        {newDeleteTimeRequests.length > 0 &&
          justificationScope !== 'WHOLE_DAY' &&
          justificationScope !== 'MULTIPLE_DAYS' && (
            <View>
              <Text style={styles.itemText}>
                Registro(s) removido(s):{' '}
                {newDeleteTimeRequests.map((req, reqIndex) => (
                  <Text key={reqIndex} style={styles.itemText}>
                    {`${formatHour(req.new_time)}${
                      reqIndex < newDeleteTimeRequests.length - 1 ? ' - ' : ''
                    }`}
                  </Text>
                ))}
              </Text>
            </View>
          )}
        <Text style={styles.itemText}>Arquivos:</Text>
        {file ? (
          <TouchableOpacity
            onPress={() => Linking.openURL(file.replace(/(^"|"$)/g, ''))}>
            <Text style={styles.itemTextAttachment}>{`• ${cutFile}`}</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.itemTextAttachmentNone}>Nenhum arquivo</Text>
        )}

        <Text style={styles.itemText}>
          {`Data e Hora da Solicitação: ${formatDateHour(item.created_at)}`}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.infoCardContainer}>
          <TouchableOpacity style={styles.pickerContainer}>
            <Text style={styles.pickerLabelFirst1}>{justification}</Text>
            <Text style={styles.pickerLabel}>Total de Solicitações</Text>
            <Image
              source={GET_ICON_TIME()}
              width={responsiveWidth(3)}
              height={responsiveHeight(3)}
              tintColor={'#000000'}
              style={styles.tabIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.pickerContainer}>
            <Text style={styles.pickerLabelFirst2}>
              {approvedJustifications}
            </Text>
            <Text style={styles.pickerLabel}>Justificativas aprovadas</Text>
            <Image
              source={GET_ICON_CLOCK()}
              width={responsiveWidth(3)}
              height={responsiveHeight(3)}
              tintColor={'#000000'}
              style={styles.tabIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.listContainerTitle}>
          <Text style={styles.titleList}>Lista de Solicitações</Text>
        </View>
        <View style={styles.listContainer}>
          {
            <FlatList
              data={allJustification}
              renderItem={({item, index}) => <Item item={item} index={index} />}
              keyExtractor={item => item.id.toString()}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
          }
        </View>
        <View style={styles.listContainerBottom} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
