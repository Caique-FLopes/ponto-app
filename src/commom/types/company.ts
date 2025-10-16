import {ILegalPerson, LegalPersonResponse} from './legalPerson';

export interface CompanyResponse {
  id: number;
  nsr_register: number;
  company_name: string;
  url_logo: string;
  state_registration: string;
  accounting_code: string;
  cno_registration: string;
  caepf_registration: string;
  hash: string;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at: string;
  deleted_by: string;
  is_deleted: boolean;
  legal_person_id: number;
  client_base_id: number;
  address_id: number;
  legalPerson: LegalPersonResponse;
}

export interface ICompany {
  id: number;
  name: string;
  legalPerson: ILegalPerson;
}
