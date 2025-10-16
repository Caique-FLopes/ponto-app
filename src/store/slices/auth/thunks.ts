import {createAsyncThunk} from '@reduxjs/toolkit';
import {
  getGenericPassword,
  setGenericPassword,
  resetGenericPassword,
} from 'react-native-keychain';
import {getUserByToken} from '../../../commom/adapters/auth';
import {setUser} from '.';

const JWT_SERVICE = 'jwt';
const GRYFO_TOKEN_SERVICE = 'gryfo-token';
const CLIENT_BASE_SERVICE = 'client-base';

export const setJwtOnKeychain = createAsyncThunk(
  'auth/setJwtOnKeychain',
  async (params: {username: string; jwt: string}, {dispatch}) => {
    await setGenericPassword(params.username, params.jwt, {
      service: JWT_SERVICE,
    });

    const loggedUser = getUserByToken(params.jwt);
    dispatch(setUser(loggedUser));
  },
);

export const setClientBaseRegisterOnKeychain = createAsyncThunk(
  'auth/setClientBaseOnKeychain',
  async (params: {clientBaseRegister: string}) => {
    await setGenericPassword('clientBase', params.clientBaseRegister, {
      service: CLIENT_BASE_SERVICE,
    });
  },
);

export const getJwtOnKeychainAndSetUser = createAsyncThunk(
  'auth/getJwtAndSetUser',
  async (_, {dispatch}) => {
    const credentials = await getGenericPassword({service: JWT_SERVICE});
    if (credentials) {
      const jwt = credentials.password;
      const loggedUser = getUserByToken(jwt);
      dispatch(setUser(loggedUser));
      return jwt;
    }
    return null;
  },
);

export const getClientBaseRegisterOnKeychain = async () => {
  try {
    const credentials = await getGenericPassword({
      service: CLIENT_BASE_SERVICE,
    });
    if (credentials) {
      return credentials.password;
    }
    return null;
  } catch (error) {
    console.error('Erro ao recuperar Client Base:', error);
    return null;
  }
};

export const clearTokensAndUser = createAsyncThunk(
  'auth/clearTokensAndUser',
  async (_, {dispatch}) => {
    const credentials = await getGenericPassword({service: JWT_SERVICE});

    if (credentials) {
      const jwt = credentials.password;
      const loggedUser = getUserByToken(jwt);
      dispatch(setUser(loggedUser));
    }

    await resetGenericPassword({service: JWT_SERVICE});
    await resetGenericPassword({service: GRYFO_TOKEN_SERVICE});
    await resetGenericPassword({service: CLIENT_BASE_SERVICE});
  },
);
