// export interface ScaleJourneyEntity {
//   id: number;
//   created_at: string;
//   created_by: string;
//   updated_at: string;
//   updated_by: string;
//   deleted_at: string;
//   deleted_by: string;
//   is_deleted: boolean;
//   weekday: string;
//   journey_id: number;
//   scale_id: number;
//   position: number;
//   pre_register: boolean;
// }

// export interface ScaleExtraHourEntity {
//   id: number;
//   scale_id: number;
//   time_type_id: number;
//   hour_quantity: number;
// }

// export interface ScaleEntity {
//   id: number;
//   name: string;
//   description: string;
//   created_at: string;
//   created_by: string;
//   updated_at: string;
//   updated_by: string;
//   deleted_at: string;
//   deleted_by: string;
//   is_deleted: boolean;
//   scaleJourneys: ScaleJourneyEntity[];
//   client_base_id: number;
//   weekly_scale: boolean;
//   scaleExtraHours: ScaleExtraHourEntity[];
// }

export interface Contract {
  id: number;
  function: string;
  startDate: string;
  rescissionDate: string | null;
}

export interface ListContract {
  registrationNumber: number | null;
  contracts: Contract[];
}
