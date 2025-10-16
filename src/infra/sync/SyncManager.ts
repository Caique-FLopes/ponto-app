import NetInfo from '@react-native-community/netinfo';

export interface SyncUnit<T = any> {
  key: string;
  fetchLocal: () => Promise<T[]>;
  sendRemote: (item: T) => Promise<any>;
  markSynced: (item: T) => Promise<T>;
}

export class SyncManager {
  private static units: SyncUnit[] = [];
  private static syncing = false;

  static register(unit: SyncUnit) {
    this.units.push(unit);
  }

  static start() {
    NetInfo.addEventListener(state => {
      if (state.isConnected && state.isInternetReachable) {
        this.runAll();
      }
    });
  }

  private static async runAll() {
    if (this.syncing) return;

    this.syncing = true;

    for (const unit of this.units) {
      try {
        const items = await unit.fetchLocal();
        for (const item of items) {
          try {
            await unit.sendRemote(item);
            await unit.markSynced(item.id);
            console.log(`[SYNC] ${unit.key} sincronizado.`);
          } catch (e) {
            console.warn(`[SYNC] Falha ao enviar ${unit.key}`, e);
          }
        }
      } catch (err) {
        console.error(`[SYNC] Erro ao sincronizar ${unit.key}:`, err);
      }
    }

    this.syncing = false;
  }
}

    