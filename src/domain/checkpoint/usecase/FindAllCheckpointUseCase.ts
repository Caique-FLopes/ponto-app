import {CheckpointRepository} from '../../../infra/database/repositories/CheckpointRepository';
import {CheckpointEntity} from '../entities/CheckpointEntity';
import {ICheckpointRepository} from '../repositories/ICheckpointRepository';

export class FindAllCheckpointUseCase {
  constructor(private repository: ICheckpointRepository) {}

  static async execute(): Promise<CheckpointEntity[]> {
    const repository = new CheckpointRepository();

    return await repository.findAll();
  }
}
