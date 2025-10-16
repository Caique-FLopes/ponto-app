import React, {useCallback, useState} from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import {AgendaChekpointItem, AgendaItem} from '../types';
import {styles} from '../styles';
import {WorkDayData} from '../../../commom/types/checkPointMirror';
import {Modal, Portal, Surface} from 'react-native-paper';

interface Props {
  dadosDoDia?: AgendaItem;
  workDayDetail?: WorkDayData;
}

const EstatisticasDoDia = ({dadosDoDia, workDayDetail}: Props) => {
  const [openResume, setResume] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<AgendaChekpointItem | null>(
    null,
  );

  function formatHourFromISOString(isoString: string): string {
    const date = new Date(isoString);
    const hours = String(date.getUTCHours()).padStart(2, '0');
    const minutes = String(date.getUTCMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  }

  const handleOpenModal = useCallback((item: AgendaChekpointItem) => {
    setSelectedItem(item);
    setResume(true);
  }, []);

  const handleCloseModal = () => {
    setResume(false);
    setSelectedItem(null);
  };

  const renderItem = useCallback(
    ({item}: {item: AgendaChekpointItem}) => {
      console.log(item.raw?.coordinates)
      return (
        <TouchableOpacity onPress={() => handleOpenModal(item)}>
          <Text style={styles.chekPointItem}>{item.hour}</Text>
        </TouchableOpacity>
      );
    },
    [handleOpenModal],
  );

  if (!dadosDoDia) {
    return (
      <View style={styles.sectionInfosDay}>
        <Text style={styles.titles}>
          Nenhuma informação encontrada para o dia selecionado.
        </Text>
      </View>
    );
  }

  const [ano, mes, dia] = dadosDoDia.title.split('-');
  const dataFormatada = `${dia}/${mes}/${ano}`;

  return (
    <View style={styles.sectionInfosDay}>
      <Text>{dataFormatada}</Text>
      <FlatList
        showsHorizontalScrollIndicator={false}
        horizontal
        data={dadosDoDia.data || []}
        keyExtractor={(_, index) => `${dadosDoDia.title}-${index}`}
        renderItem={renderItem}
        contentContainerStyle={styles.sectionChekPoint}
      />

      {workDayDetail && (
        <View style={{marginTop: 12}}>
          <Text style={styles.totalTitle}>Resumo do Dia</Text>
          <Text style={styles.totalItem}>
            Horas Trabalhadas: {workDayDetail.statistics.timeWorked.hours}h{' '}
            {workDayDetail.statistics.timeWorked.minutes}m
          </Text>
          <Text style={styles.totalItem}>
            Carga Horária Prevista: {workDayDetail.statistics.workload.hours}h{' '}
            {workDayDetail.statistics.workload.minutes}m
          </Text>
          {workDayDetail.statistics.timeBankTime ? (
            <Text style={styles.totalItem}>
            Banco de Horas: {workDayDetail.statistics.timeBankTime.hours}h{' '}
            {workDayDetail.statistics.timeBankTime.minutes}m
            </Text>
          ) : null}
          
          <Text style={styles.totalItem}>
            Descanso Semanal Remunerado:{' '}
            {workDayDetail.statistics.paidWeeklyRestTime.hours}h{' '}
            {workDayDetail.statistics.paidWeeklyRestTime.minutes}m
          </Text>
          <Text style={styles.totalItem}>
            Faltas: {workDayDetail.statistics.absences}
          </Text>
          {workDayDetail.statistics.extras.map((statistic, index) => (
            <Text key={index}>
              {statistic.title}: {statistic.time.positive ? '+' : '-'}{' '}
              {statistic.time.hours}h {statistic.time.minutes}m
            </Text>
          ))}
        </View>
      )}
      <Portal>
        <Modal
          visible={openResume}
          onDismiss={handleCloseModal}
          contentContainerStyle={{
            padding: 20,
            margin: 20,
            backgroundColor: 'white',
            borderRadius: 8,
          }}>
          {selectedItem && (
            <View>
              <Text style={styles.totalTitle}>Detalhes da Batida do Ponto</Text>
              <Text style={styles.totalItem}>
                Data:{' '}
                {selectedItem?.raw?.date
                  ? new Date(selectedItem.raw.date).toLocaleString('pt-BR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : ''}
              </Text>
              <Text style={styles.totalItem}>
                Criado em:
                {new Date(selectedItem.raw.date).toLocaleString('pt-BR')}
              </Text>
              <Text style={styles.totalItem}>
                Registrado por: {selectedItem.raw?.createdBy}
              </Text>
              <Text style={styles.totalItem}>
                Tipo de Reconhecimento: {selectedItem.raw?.recognitionType}
              </Text>
              <Text style={styles.totalItem}>
                Tipo de Dispositivo: {selectedItem.raw?.deviceType}
              </Text>
              <Text style={styles.totalItem}>
                Descrição do Tipo: {selectedItem.raw?.checkpointTypeDescription}
              </Text>
              {(selectedItem.raw.coordinates && selectedItem.raw.coordinates.longitude && selectedItem.raw.coordinates.latitude) ? 
              (<><Text style={styles.totalItem}>
                Latitude: {selectedItem.raw?.coordinates.latitude}
              </Text>
              <Text style={styles.totalItem}>
                Longitude: {selectedItem.raw?.coordinates.longitude}
              </Text>
              </>) : null}
            </View>
          )}
        </Modal>
      </Portal>
    </View>
  );
};

export default EstatisticasDoDia;
