import {CheckpointRepository} from '../../../infra/database/repositories/CheckpointRepository';
import {SyncManager} from '../../../infra/sync/SyncManager';
import checkPointService from '../../../services/checkPointService';

export function registerCheckpointSync() {
  const repo = new CheckpointRepository();

  SyncManager.register({
    key: 'checkpoints',
    fetchLocal: () => repo.findUnsynced(),
    sendRemote: item => checkPointService.postGeoCheckpoint(item),
    markSynced: item => repo.markSynced(item.id),
  });
}
