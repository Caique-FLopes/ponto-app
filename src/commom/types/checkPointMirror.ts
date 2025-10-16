export interface CheckPointMirrorDTO {
  baseId: number;
  contractIds: number[];
  collaboratorCpf: string;
  startDate: string;
  endDate: string;
}

export interface JustificationCheckPointRequestEntity {
  id: number;
  justificationRequest: {
    reasoning: {
      name: string;
      description: string;
    };
    status: string;
  };
}

type ToleranceTypeIn =
  | 'BEFORE_ENTRY'
  | 'AFTER_ENTRY'
  | 'BEFORE_EXIT'
  | 'AFTER_EXIT'
  | 'MAX_DAILY'
  | 'TOLERANCE_BY_MAX'
  | 'TOLERANCE_BY_ENTRY';
type TypeTimeIn = 'NORMAL' | 'EARLY' | 'LATE' | 'ABSENT' | 'UNKNOWN';
type Collor = 'BLACK' | 'ORANGE' | 'RED' | 'PINK' | 'PURPLE';
export interface CheckPointInJourneyEntity {
  id: number;
  cpf: string;
  time_check_point: string;
  time_zone_check_point: string;
  register_type: number;
  register_description: string;
  identifier_type: string;
  identifier_description: string;
  marking_type: number;
  marking_description: string;
  time_register_rep_p?: string;
  nsr_register?: number;
  hash?: string;
  data_image?: string;
  data_biometric?: string;
  data_mifare?: string;
  data_password?: string;
  device?: string;
  active_checkpoint?: boolean;
  recognition_type?: string;
  created_at: string;
  created_by: string;
  updated_at?: string;
  updated_by?: string;
  deleted_at?: string;
  deleted_by?: string;
  is_deleted?: boolean;
  employer_identification_type?: string;
  employer_identification?: string;
  company_id?: string;
  collaborator_id?: string;
  loc_latitude?: string;
  loc_longitude?: string;
  loc_timestamp?: string;
  loc_speed?: number;
  check_point_type_id?: number;
  hidden_checkpoint?: boolean;
  justificationCheckpointRequests: JustificationCheckPointRequestEntity[];
  contract_id?: number;
  collaborator_cpf: string;
  time_check_point_adjusted: string;
  journey_time_in: string;
  tolerance_time_in: string;
  tolerance_type_in: ToleranceTypeIn;
  type_time_in: TypeTimeIn;
  color_in: Collor;
}

export interface ExtraHours {
  hours: number;
  id: number;
  journey_tolerance_id: number;
  time_tolerance_id: number;
  time_type_id: number;
  hour_type_id: number;
  hour_quantity: number;
  timeType: {
    id: number;
    name: string;
    type: string;
    code: string;
    computation: string;
    created_at: string;
    created_by: string;
    client_base_id: number;
    is_deleted: boolean;
  };
}
export interface CheckPointMirrorEntity {
  day: string;
  weekday: string;
  journeyName: string;
  journeyId: number;
  journeyChangeTime: string;
  total_hours: number;
  day_off: boolean;
  checkPointsInJourney: CheckPointInJourneyEntity[];
  chp: number;
  ht: number;
  htnd: number;
  hnt: number;
  ft: number;
  dsr: number;
  overtime: number;
  timeBank: number;
  time_bank_color_in: string;
  htn: number;
  fd: number;
  extraHours: ExtraHours[];
}

// export interface Totals {
//   totalChp: number;
//   totalHt: number;
//   totalHnt: number;
//   totalHtn: number;
//   totalFd: number;
//   totalDsr: number;
//   totalTimeBank: number;
//   extraHours: ExtraHoursEntry[];
// }

export interface Time {
  hours: number;
  minutes: number;
  positive: boolean;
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
export interface ExtraHoursEntry {
  type: string;
  total: number;
  timeType: string;
}
// export interface CheckpointMirrorResponse {
//   mirrors: CheckPointMirrorEntity[];
//   totals: Totals;
// }

export interface CheckPoint {
  id: number;
  checkpointTypeId: number;
  checkpointTypeDescription: string;
  date: string;
  belongsToTheNextDay: boolean;
  isHidden: boolean;
  deviceType: string;
  recognitionType?: string;
  contractId?: number;
  justificationRequests: {
    id: number;
    justificationRequest: any;
  };
}

export interface ContractAlternative {
  id: number;
  jobTitle: string;
}

export interface WorkDay {
  id: number;
  title: string;
  description: string;
  isDayOff: boolean;
  deductNotWorkedHoursFromOvertime: boolean;
  workload: {
    hours: number;
    minutes: number;
  };
  overnightShiftEndTime: any;
  workShifts: {
    id: number;
    startAt: {
      hours: number;
      minutes: number;
    };
    endsAt: {
      hours: number;
      minutes: number;
    };
    expectedDuration: {
      hours: number;
      minutes: number;
    };
  };
  toleranceRules: {
    earlyEntrance: number;
    lateEntrance: number;
    earlyExit: number;
    lateExit: number;
    maxTolerancePerDay: number;
    overtimeHourType: {
      id: number;
      name: string;
      type: string;
      code: string;
      multiplier: number;
    };
    undertimeHourType: {
      id: number;
      name: string;
      type: string;
      code: string;
      multiplier: number;
    };
    splitOvertimeRules: {
      id: number;
      overtimeHourType: {
        id: number;
        name: string;
        type: string;
        code: string;
        multiplier: number;
      };
      timeAmount: any;
    };
  };
}
export interface WorkDayData {
  date: string;
  dayOfWeek: string;
  workDay: WorkDay;
  checkpoints: CheckPoint[];
  contractAlternatives: ContractAlternative[];
  statistics: {
    workload: {hours: number; minutes: number};
    timeWorked: {hours: number; minutes: number};
    paidWeeklyRestTime: {hours: number; minutes: number};
    timeBankTime: {hours: number; minutes: number};
    extras: {title: string, type: string, time: Time}[];
    absences: number;
  };
}

export interface CheckpointMirrorResponse {
  collaboratorCpf: string;
  timeBankStatistics: {};
  totals: Totals;
  workDayData: WorkDayData[];
}
