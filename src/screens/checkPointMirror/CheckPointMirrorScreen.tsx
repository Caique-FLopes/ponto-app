import React from 'react';
import {ScrollView, View, ActivityIndicator, FlatList} from 'react-native';
import {
  CalendarProvider,
  ExpandableCalendar,
  LocaleConfig,
} from 'react-native-calendars';
import {styles} from './styles';
import {useCheckPointMirror} from './useCheckPointMirror';
import ListaContratos from './components/ListaContratos';
import EstatisticasDoDia from './components/EstatisticasDoDia';
import EstatisticasTotais from './components/EstatisticasTotais';
import theme from '../../theme/light';

LocaleConfig.locales['pt'] = {
  monthNames: [
    'Janeiro',
    'Fevereiro',
    'Março',
    'Abril',
    'Maio',
    'Junho',
    'Julho',
    'Agosto',
    'Setembro',
    'Outubro',
    'Novembro',
    'Dezembro',
  ],
  monthNamesShort: [
    'jan',
    'fev',
    'mar',
    'abr',
    'mai',
    'jun',
    'jul',
    'ago',
    'set',
    'out',
    'nov',
    'dez',
  ],
  dayNames: [
    'domingo',
    'segunda-feira',
    'terça-feira',
    'quarta-feira',
    'quinta-feira',
    'sexta-feira',
    'sábado',
  ],
  dayNamesShort: ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'],
  today: 'Hoje',
};

LocaleConfig.defaultLocale = 'pt';

const CheckPointMirrorScreen = () => {
  const {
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
  } = useCheckPointMirror();

  return (
    <FlatList
      data={[]}
      keyExtractor={() => 'dummy'}
      ListHeaderComponent={
        <>
          <CalendarProvider date={day}>
            <ExpandableCalendar
              firstDay={1}
              markedDates={{
                [selectedDay]: {
                  selected: true,
                  marked: true,
                  selectedColor: theme.colors.primary,
                  textColor: '#FFF',
                },
              }}
              onDayPress={day => setSelectedDay(day.dateString)}
              onMonthChange={month => onMonthChange(month.dateString)}
            />
            <View style={styles.separator} />
            <EstatisticasDoDia
              dadosDoDia={dadosDoDia}
              workDayDetail={workDayDetail}
            />
          </CalendarProvider>
          <EstatisticasTotais totals={mirror?.totals} />
          {loading && (
            <View style={{padding: 20, alignItems: 'center'}}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
          )}
          <ListaContratos data={contracts} onSelect={handleSelectContract} />
        </>
      }
    />
  );
};

export default CheckPointMirrorScreen;
