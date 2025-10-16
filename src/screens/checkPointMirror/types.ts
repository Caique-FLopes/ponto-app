import {Time} from '../../commom/types/checkPointMirror';
import {CheckPoint} from '../../commom/types/checkPointMirror';

export interface AgendaChekpointItem {
  hour: string;
  duration?: string;
  title?: string;
  raw: {
    belongsToTheNextDay: boolean;
    checkpointTypeDescription: string;
    checkpointTypeId: number;
    contractId?: number | null;
    coordinates: {latitude: string; longitude: string};
    createdAt: string;
    createdBy: string;
    date: string;
    deviceType: string;
    id: number;
    isHidden: boolean;
    justificationRequests: [];
    recognitionType: string;
  };
}

export interface AgendaItem {
  title: string;
  data: AgendaChekpointItem[];
}

export interface ExtraTotals {
  title: string;
  type: string;
  time: Time;
}

export interface Totals {
  extraHours: any[];
  extraTotals: ExtraTotals[];
  totalAbsences: number;
  totalPaidWeeklyRestTime: Time;
  totalTimeBankTime: Time;
  totalTimeWorked: Time;
  totalWorkload: Time;
}
