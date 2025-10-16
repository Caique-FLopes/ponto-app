import React, {createContext, useContext, useEffect, useState} from 'react';
import {AppDataSource} from '../infra/database/DataSource';
import {useSyncManager} from '../infra/sync/useSyncManager';

const DatabaseContext = createContext(null);

export const DatabaseProvider = ({children}) => {
  const [initialized, setInitialized] = useState(false);
  useSyncManager();

  useEffect(() => {
    const init = async () => {
      if (!AppDataSource.isInitialized) {
        await AppDataSource.initialize();
      }
      setInitialized(true);
    };

    init();
  }, []);

  if (!initialized) return null;

  return (
    <DatabaseContext.Provider value={AppDataSource}>
      {children}
    </DatabaseContext.Provider>
  );
};

export const useDatabase = () => {
  const ctx = useContext(DatabaseContext);
  if (!ctx)
    throw new Error('useDatabase must be used within a DatabaseProvider');
  return ctx;
};
