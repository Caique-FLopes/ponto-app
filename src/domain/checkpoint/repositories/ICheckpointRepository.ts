import {CheckpointEntity} from '../entities/CheckpointEntity';

export interface ICheckpointRepository {
  create(data: CheckpointEntity): Promise<CheckpointEntity>;
  findById(id: number): Promise<CheckpointEntity | null>;
  findAll(): Promise<CheckpointEntity[]>;
  delete(id: number): Promise<void>;
  findUnsynced(): Promise<CheckpointEntity[]>;
}
