import {AxiosInstance, AxiosRequestConfig, AxiosResponse} from 'axios';
import axiosInstace from './axiosInstance';

export default class BaseService {
  private axios: AxiosInstance;

  constructor(customAxios?: AxiosInstance) {
    this.axios = customAxios ?? axiosInstace;
  }

  protected async get<T>(
    url: string,
    params?: Record<string, any>,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response: AxiosResponse<T> = await this.axios.get(url, {
      params,
      ...config,
    });
    return response.data;
  }

  protected async post<T>(
    url: string,
    data?: Record<string, any>,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response: AxiosResponse<T> = await this.axios.post(url, data, config);
    return response.data;
  }

  protected async put<T>(
    url: string,
    data?: Record<string, any>,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response: AxiosResponse<T> = await this.axios.put(url, data, config);
    return response.data;
  }

  protected async delete<T>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response: AxiosResponse<T> = await this.axios.delete(url, config);
    return response.data;
  }
}
