import {AuthState} from './types';

export const initialState: AuthState = {
  loggedUser: null,
  hasMadeInitialVerification: false,
  clientBases: [],
  selectedClientBase: null,
};
