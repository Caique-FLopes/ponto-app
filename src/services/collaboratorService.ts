import {CollaboratorResponse} from '../commom/types/collaborator';
import BaseService from './baseService';

class CollaboratorService extends BaseService {
  constructor() {
    super();
  }

  getByCpf(baseId: number, cpf: string): Promise<CollaboratorResponse> {
    return this.get<CollaboratorResponse>(
      `collaborator/search-by-cpf/${baseId}/${cpf}`,
    );
  }
}

export default new CollaboratorService();
