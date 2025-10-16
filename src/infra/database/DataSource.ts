import 'reflect-metadata';
import {DataSource} from 'typeorm/browser';
import {CheckpointEntity} from '../../domain/checkpoint/entities/CheckpointEntity';
import SQLite from 'react-native-sqlite-storage';

console.log('SQLite driver:', SQLite);

SQLite.DEBUG(true);
SQLite.enablePromise(true);

export const AppDataSource = new DataSource({
  type: 'react-native',
  database: 'app.db',
  location: 'default',
  driver: SQLite,
  logging: true,
  synchronize: true,
  entities: [CheckpointEntity],
  migrations: [],
  subscribers: [],
});
