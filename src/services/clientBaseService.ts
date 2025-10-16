import {ClientBaseResponse} from '../commom/types/clientBase';
import BaseService from './baseService';

class ClientBaseService extends BaseService {
  constructor() {
    super();
  }

  getAll(): Promise<ClientBaseResponse[]> {
    return this.get<ClientBaseResponse[]>('/client-base');
  }

  getByRegisters(registers: string[]): Promise<ClientBaseResponse[]> {
    return this.post<ClientBaseResponse[]>('/client-base/find-by-register', {
      registers,
    });
  }
}

export default new ClientBaseService();
