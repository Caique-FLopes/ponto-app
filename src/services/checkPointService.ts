import {
  CheckPointDTO,
  GeoCheckPointDTO,
  CheckPointResponse,
  CheckPointByBaseDto,
  AllCheckpointsByBaseDto,
} from '../commom/types/checkPoint';
import CheckPointInstance from './axiosInstanceCheckPoint';

class CheckPointService {
  constructor() {}

  postCheckpoint(data: CheckPointDTO): Promise<CheckPointResponse> {
    return CheckPointInstance.post<CheckPointResponse>(
      '/checkpoint',
      data,
    ).then(r => r.data);
  }

  getPoints(data: CheckPointByBaseDto): Promise<AllCheckpointsByBaseDto[]> {
    return CheckPointInstance.post<AllCheckpointsByBaseDto[]>(
      '/check-point/collaborator-by-base',
      data,
    ).then(r => r.data);
  }

  postGeoCheckpoint(data: GeoCheckPointDTO): Promise<CheckPointResponse> {
    return CheckPointInstance.post<CheckPointResponse>(
      '/checkpoint',
      data,
    ).then(r => r.data);
  }
}

export default new CheckPointService();
