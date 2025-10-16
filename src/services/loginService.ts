import BaseService from './baseService';
import {LoginDto, KeycloakAuthResponse} from '../commom/types/auth';

class LoginService extends BaseService {
  constructor() {
    super();
  }

  login(data: LoginDto): Promise<KeycloakAuthResponse> {
    return this.post<KeycloakAuthResponse>('/auth/login', data);
  }
}

export default new LoginService();
