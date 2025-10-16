import {IUser} from '../../../commom/types/auth';
import {IClientBase} from '../../../commom/types/clientBase';

export interface AuthState {
  loggedUser: IUser | null;
  hasMadeInitialVerification: boolean;
  clientBases: IClientBase[];
  selectedClientBase: IClientBase | null;
}
