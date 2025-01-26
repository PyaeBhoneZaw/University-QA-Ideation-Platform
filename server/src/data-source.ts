import { DataSource } from 'typeorm';
import { User } from './entities/user.entity';

export const dataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [User],
  logging: ['error', 'warn', 'migration'],
  synchronize: true,
});
