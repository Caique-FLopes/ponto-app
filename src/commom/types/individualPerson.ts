import {ContactResponse} from './contact';

export interface IndividualPersonResponse {
  id: number;
  person_id: number;
  cpf: string;
  pis: string;
  work_card: string;
  rg: string;
  rg_issuer: string;
  rg_issuer_uf: string;
  cnh: string;
  birth_date: string;
  place_birth: string;
  gender: string;
  marital_status: string;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at: string;
  deleted_by: string;
  is_deleted: boolean;
  person: PersonResponse;
  biometricData: BiometricDataResponse;
}

interface BiometricDataResponse {
  name: string;
  id: number;
  value: string;
  biometric_type: string;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at: string;
  deleted_by: string;
  is_deleted: boolean;
  individual_person_id: number;
}

interface PersonResponse {
  id: number;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at: string;
  deleted_by: string;
  is_deleted: boolean;
  name: string;
  nationality_id: number;
  address_id: number;
  contacts: ContactResponse[];
}

export interface IIndividualPerson {
  cpf: string;
}
