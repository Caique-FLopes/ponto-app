import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import {handleError} from './utils';

const instance = axios.create({
  baseURL: 'https://prod.storage.gryfo.com.br/api',
  headers: {
    'Content-Type': 'application/json',
    'X-Client-Version': process.env.X_CLIENT_VERSION || '4.0.0-beta-23',
  },
});

instance.interceptors.request.use(
  async (
    config: InternalAxiosRequestConfig,
  ): Promise<InternalAxiosRequestConfig> => {
    return config;
  },
  (error: AxiosError) => {
    handleError(error);
    return Promise.reject(error);
  },
);

instance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    handleError(error);
    return Promise.reject(error);
  },
);

export default instance;
