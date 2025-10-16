import React from 'react';
import {View, Text} from 'react-native';
import {Totals} from '../types';
import {styles} from '../styles';

interface Props {
  totals?: Totals;
}

const TimeDisplay = ({label, hours, minutes}: {label: string; hours: number; minutes: number}) => (
  <Text style={styles.totalItem}>
    {label}: {hours}h {minutes}m
  </Text>
);

const EstatisticasTotaisComponent = ({totals}: Props) => {
  console.log(totals);
  if (!totals) return null;

  const {
    totalAbsences,
    totalTimeWorked,
    totalWorkload,
    totalTimeBankTime,
    totalPaidWeeklyRestTime,
    extraTotals,
  } = totals;

  return (
    <View style={styles.sectionTotalsDay}>
      <Text style={styles.totalTitle}>Resumo Mensal</Text>
      <Text style={styles.totalItem}>Total de Faltas: {totalAbsences}</Text>

      <TimeDisplay label="Horas Trabalhadas" {...totalTimeWorked} />
      <TimeDisplay label="Carga Horária Prevista" {...totalWorkload} />
      <TimeDisplay label="Banco de Horas" {...totalTimeBankTime} />
      <TimeDisplay label="Descanso Semanal Remunerado" {...totalPaidWeeklyRestTime} />

      {extraTotals.length > 0 && (
        <View style={styles.extraTotalsContainer}>
          {extraTotals.map((extra, index) => (
            <TimeDisplay key={index} label={extra.title} {...extra.time} />
          ))}
        </View>
      )}
    </View>
  );
};

const EstatisticasTotais = React.memo(EstatisticasTotaisComponent);

export default EstatisticasTotais;
