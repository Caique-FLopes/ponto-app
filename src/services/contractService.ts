import {ListContract} from '../commom/types/contract';
import BaseService from './baseService';

class CollaboratorService extends BaseService {
  constructor() {
    super();
  }

  getContractsFindByCollaboratorId(
    collaboratorId: number,
  ): Promise<ListContract[]> {
    return this.get<ListContract[]>(
      `/contract/find-contract-groups-by-collaborator/${collaboratorId}`,
    );
  }
}

export default new CollaboratorService();
