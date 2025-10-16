import BaseService from './baseService';
import {GryfoAuthResponse, GryfoAuthDTO} from '../commom/types/auth';
import gryfoInstance from './gryfoAxiosInstance';

class GryfoAuthService extends BaseService {
  constructor() {
    super(gryfoInstance);
  }

  authenticate(data: GryfoAuthDTO): Promise<GryfoAuthResponse> {
    return this.post<GryfoAuthResponse>('/android/login', data)
  }
}

export default new GryfoAuthService();
