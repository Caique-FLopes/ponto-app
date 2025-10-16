export interface CollaboratorResponse {
  id: number;
  collaborator_name: string;
  collaborator_cpf: string;
  company_id: number;
  company_name: string;
  company_cnpj: string;
  integrate_with_gryfo: boolean;
}

export interface ICollaborator {
  id: number;
  collaborator_name: string;
  collaborator_cpf: string;
  company_id: number;
  company_name: string;
  company_cnpj: string;
  integrate_with_gryfo: boolean;
}
