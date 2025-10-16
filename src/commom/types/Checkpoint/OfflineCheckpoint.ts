type Devices = 'app-collector' | 'app-individual';

export enum CheckPointIdentifierType {
  app = '01',
}

export interface InfosCheckpoint {
  collaborator_cpf: string;
  time_check_point: string;
  register_type?: number;
  identifier_type: CheckPointIdentifierType;
  marking_type: number;
  device?: Devices;
  recognition_type: string;
  data_image?: string;
  time_zone_check_point?: string;
  employer_identification?: string;
  employer_identification_type?: string;
  client_base_id?: number;
  isSync?: boolean;
}

export interface GeoCheckpoint {
  loc_latitude: string;
  loc_longitude: string;
  loc_speed: number;
  loc_timestamp: string;
}

export interface OfflineCheckpoint extends InfosCheckpoint, GeoCheckpoint {}
