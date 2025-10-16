import {registerCheckpointSync} from '../domain/checkpoint/sync/registerCheckpointSync';
import {CheckpointRepository} from '../infra/database/repositories/CheckpointRepository';
import {SyncManager} from '../infra/sync/SyncManager';
import checkPointService from '../services/checkPointService';

export function registerAllSyncUnits() {
  SyncManager.register({
    key: 'checkpoint',
    fetchLocal: () => new CheckpointRepository().findUnsynced(),
    sendRemote: item => checkPointService.postGeoCheckpoint(item),
    markSynced: item => new CheckpointRepository().markSynced(item),
  });

  SyncManager.start();
}
