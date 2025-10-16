import {CheckpointRepository} from '../infra/database/repositories/CheckpointRepository';
import {CreateCheckpointUseCase} from '../domain/checkpoint/usecase/CreateCheckpointUseCase';

export default class CheckpointOfflineService {
  private useCase: CreateCheckpointUseCase;

  constructor() {
    const repository = new CheckpointRepository();
    this.useCase = new CreateCheckpointUseCase(repository);
  }

  async execute(data: Parameters<CreateCheckpointUseCase['execute']>[0]) {
    return await this.useCase.execute(data);
  }
}
