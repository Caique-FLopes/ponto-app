export interface LegalPersonResponse {
  id: number;
  person_id: number;
  cnpj: string;
  corporate_name: string;
  trade_name: string;
  entity_type: string;
  incorporation_date: string;
  activity_status: string;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at: string;
  deleted_by: string;
  is_deleted: boolean;
}

export interface ILegalPerson {
  id: number;
  personId: number;
  cnpj: string;
  corporateName: string;
  tradeName: string;
}

export enum DocTypes {
  cnpj = 'CNPJ',
  cpf = 'CPF',
}
