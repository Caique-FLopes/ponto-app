import {
  JustificationRequestResponse,
  JustificationDto,
  ReasoningRequestResponse,
  MissingCheckPointsDTO,
  AttachmentsDTO,
  MissingCheckPointsResponseDTO,
} from '../commom/types/justification';
import BaseService from './baseService';

class CheckPointService extends BaseService {
  constructor() {
    super();
  }

  getJustification(
    cpf: string,
    id: number,
  ): Promise<JustificationRequestResponse[]> {
    return this.get<JustificationRequestResponse[]>(
      `/justification/request/${cpf}/${id}`,
    );
  }

  postJustificationRequest(
    data: JustificationDto,
  ): Promise<JustificationRequestResponse[]> {
    return this.post<JustificationRequestResponse[]>(
      `/justification/request`,
      data,
    );
  }

  getReasoning(id: number): Promise<ReasoningRequestResponse[]> {
    return this.get<ReasoningRequestResponse[]>(`/reasoning/${id}`);
  }

  postMissingCheckPoint(
    data: MissingCheckPointsDTO,
  ): Promise<MissingCheckPointsResponseDTO[]> {
    return this.post<MissingCheckPointsResponseDTO[]>(
      `/check-point/find-missing-checkpoints-by-base`,
      data,
    );
  }

  postAttachments(data: AttachmentsDTO): Promise<string> {
    return this.post<string>(
      `/azure/upload-attachments`,
      data
    );
  }
}

export default new CheckPointService();
