import {AppDataSource} from '../DataSource';
import {CheckpointEntity} from '../../../domain/checkpoint/entities/CheckpointEntity';
import {ICheckpointRepository} from '../../../domain/checkpoint/repositories/ICheckpointRepository';

export class CheckpointRepository implements ICheckpointRepository {
  private repo = AppDataSource.getRepository(CheckpointEntity);

  async create(data: CheckpointEntity): Promise<CheckpointEntity> {
    return this.repo.save(data);
  }

  async findById(id: number): Promise<CheckpointEntity | null> {
    return this.repo.findOneBy({id});
  }

  async findAll(): Promise<CheckpointEntity[]> {
    return this.repo.find();
  }

  async findUnsynced(): Promise<CheckpointEntity[]> {
    return this.repo.find({
      where: {
        isSync: false,
      },
    });
  }

  async markSynced(id: number): Promise<void> {
    await this.repo.update({id}, {isSync: true});
  }

  async delete(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}
