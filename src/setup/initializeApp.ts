import {AppDataSource} from '../infra/database/DataSource';
import {registerAllSyncUnits} from './registerAllSyncUnits';

export async function initializeApp(): Promise<void> {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
  registerAllSyncUnits();
}
