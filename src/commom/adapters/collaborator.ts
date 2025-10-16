import {CollaboratorResponse, ICollaborator} from '../types/collaborator';

export const getCollaboratorByResponse = (
  response: CollaboratorResponse,
): ICollaborator => ({
  id: response.id,
  collaborator_name: response.collaborator_name,
  collaborator_cpf: response.collaborator_cpf,
  company_id: response.company_id,
  company_name: response.company_name,
  company_cnpj: response.company_cnpj,
});
