import {CheckpointRepository} from '../../../infra/database/repositories/CheckpointRepository';
import {CheckpointEntity} from '../entities/CheckpointEntity';
import {ICheckpointRepository} from '../repositories/ICheckpointRepository';
import {OfflineCheckpoint} from '../../../commom/types/Checkpoint/OfflineCheckpoint';
export class CreateCheckpointUseCase {
  constructor(private repository: ICheckpointRepository) {}

  static async execute(data: CheckpointEntity): Promise<CheckpointEntity> {
    const repository = new CheckpointRepository();
    const checkpoint = new CheckpointEntity();

    Object.assign(checkpoint, data);

    return await repository.create(checkpoint);
  }
}
