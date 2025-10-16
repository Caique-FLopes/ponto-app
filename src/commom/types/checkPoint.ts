export interface CheckPointDTO {
  collaborator_cpf: string;
  time_check_point: string;
  register_type?: number;
  identifier_type: string;
  marking_type: number;
  device?: string;
  recognition_type: string;
  data_image?: string;
  time_zone_check_point?: string;
  employer_identification?: string;
  employer_identification_type?: string;
  client_base_id?: number;
}

export interface CheckPointByBaseDto {
  take: number;
  skip: number;
  baseId: number;
  date: string;
  company?: number;
  cpf?: string;
  department?: number;
  access_group?: number;
  scale?: number;
  withCheckpoint?: boolean;
  withoutCheckpoint?: boolean;
  selectedHierarchy?: number;
}

export interface CheckPointEntity {
  id: number;
  collaborator_cpf: string;
  time_check_point: string;
  register_type: number;
  register_description: string;
  identifier_type: string;
  identifier_description: string;
  marking_type: number;
  marking_description: string;
  time_register_rep_p: string;
  nsr_register: number;
  hash: string;
  data_image: string;
  data_biometric: string;
  data_mifare: string;
  data_password: string;
  device: string;
  recognition_type: string;
  time_zone_check_point: string;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at: string;
  deleted_by: string;
  is_deleted: boolean;
  check_point_type_id: number;
}

export interface AllCheckpointsByBaseDto {
  collaborator_name: string;
  checkPoints: CheckPointEntity[];
}

export interface GeoCheckPointDTO extends CheckPointDTO {
  loc_latitude: string;
  loc_longitude: string;
  loc_speed: number;
  loc_timestamp: string;
}

export enum CheckPointIdentifierType {
  app = '01',
}

export enum CheckPointMarkingTypes {
  online,
  offline,
}

export enum CheckPointRegisterTypes {
  'REP-P' = 7,
}

export interface CheckPointResponse {
  collaborator_cpf: string;
  time_check_point: string;
  register_type?: number;
  identifier_type: string;
  marking_type: number;
  device?: string;
  recognition_type?: string;
  data_image?: string;
  time_zone_check_point: string;
  employer_identification?: string;
  employer_identification_type?: string;
  client_base_id: number;
  loc_latitude: string;
  loc_longitude: string;
  loc_speed: number;
  loc_timestamp: string;
}

export interface ICheckPoint {
  collaborator_cpf: string;
  time_check_point: string;
  identifier_type: string;
  marking_type: number;
  time_zone_check_point: string;
  client_base_id: number;
  loc_latitude: string;
  loc_longitude: string;
  loc_speed: number;
  loc_timestamp: string;
  device?: string;
  recognition_type?: string;
}
