import axios, {
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosRequestHeaders,
  AxiosError,
  AxiosResponse,
  AxiosRequestConfig,
} from 'axios';
import {getGenericPassword} from 'react-native-keychain';
import {handleError} from './utils';
import * as RootNavigation from '../navigation/RootNavigation';

const JWT_SERVICE = 'jwt';

const instance: AxiosInstance = axios.create({
  baseURL: process.env.API_URL_CHECKPOINT || '',
  headers: {
    'Content-Type': 'application/json',
  },
});

const getAuthHeader = async (): Promise<AxiosRequestHeaders | undefined> => {
  const credentials = await getGenericPassword({service: JWT_SERVICE});
  if (credentials) {
    const jwt = credentials.password;
    const token = jwt;
    if (token) {
      return {
        Authorization: `Bearer ${token}`,
      } as AxiosRequestHeaders;
    } else {
      return undefined;
    }
  }
};

instance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    handleError(error);
    return Promise.reject(error);
  },
);

instance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (config.url && config.url.endsWith('/check-point/collaborator-by-base')) {
    config.baseURL = process.env.API_URL;
  } else {
    config.baseURL = process.env.API_URL_CHECKPOINT;
  }
  return config;
});

instance.interceptors.request.use(
  async (
    config: InternalAxiosRequestConfig,
  ): Promise<InternalAxiosRequestConfig> => {
    const authHeader = await getAuthHeader();
    if (authHeader) {
      config.headers = {
        ...config.headers,
        ...authHeader,
      } as AxiosRequestHeaders;
    }
    return config;
  },
  (error: AxiosError) => {
    handleError(error);
    return Promise.reject(error);
  },
);

instance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    handleError(error);
    if (
      error.response?.data.message.statusCode === 401 &&
      error.response?.data.message.message === 'Unauthorized'
    ) {
      RootNavigation.navigate('Login');
    }
    return Promise.reject(error);
  },
);

export default instance;
