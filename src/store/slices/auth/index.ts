import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {initialState} from './constants';
import {AuthState} from './types';
import {IUser} from '../../../commom/types/auth';
import {IClientBase} from '../../../commom/types/clientBase';

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state: AuthState, action: PayloadAction<IUser>) => {
      state.loggedUser = action.payload;
    },
    setInitialVerification: (
      state: AuthState,
      action: PayloadAction<boolean>,
    ) => {
      state.hasMadeInitialVerification = action.payload;
    },
    setClientBases: (
      state: AuthState,
      action: PayloadAction<IClientBase[]>,
    ) => {
      state.clientBases = action.payload;
    },
    setSelectedClientBase: (
      state: AuthState,
      action: PayloadAction<IClientBase>,
    ) => {
      state.selectedClientBase = action.payload;
    },
  },
});

export const {
  setUser,
  setInitialVerification,
  setClientBases,
  setSelectedClientBase,
} = authSlice.actions;

export default authSlice.reducer;
