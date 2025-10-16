import {
  CheckPointMirrorDTO,
  CheckpointMirrorResponse,
} from '../commom/types/checkPointMirror';
import BaseService from './baseService';

class CheckPointMirrorService extends BaseService {
  constructor() {
    super();
  }

  getAll(data: CheckPointMirrorDTO): Promise<CheckpointMirrorResponse> {
    return this.get<CheckpointMirrorResponse>('/check-point-mirror', data);
  }
  // getAll(data: CheckPointMirrorDTO): Promise<CheckPointMirrorResponse> {
  //   return this.get<CheckPointMirrorResponse>('/check-point-mirror', data);
  // }
}

export const checkPointMirrorService = new CheckPointMirrorService();
