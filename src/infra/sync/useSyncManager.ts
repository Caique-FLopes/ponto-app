import NetInfo from '@react-native-community/netinfo';
import {useEffect, useRef, useState} from 'react';
import {AppDataSource} from '../database/DataSource';
import {SyncManager} from './SyncManager';

export const useSyncManager = () => {
  const hasSyncedOnMount = useRef(false);
  const [isConnected, setIsConnected] = useState<boolean>(false);

  const sync = async () => {
    if (!AppDataSource.isInitialized) return;
    SyncManager.start();
  };

  useEffect(() => {
    NetInfo.fetch().then(state => {
      if (state.isConnected) setIsConnected(true);
    });
  }, []);

  useEffect(() => {
    const checkInitialSync = async () => {
      if (!AppDataSource.isInitialized) return;

      const state = await NetInfo.fetch();
      if (state.isConnected && !hasSyncedOnMount.current) {
        hasSyncedOnMount.current = true;
        sync();
      }
    };

    checkInitialSync();

    const unsubscribeNetInfo = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected ?? false);
      if (state.isConnected && AppDataSource.isInitialized) {
        sync();
      }
    });

    return () => {
      unsubscribeNetInfo();
    };
  }, []);

  return {
    sync,
    isConnected,
  }
};
