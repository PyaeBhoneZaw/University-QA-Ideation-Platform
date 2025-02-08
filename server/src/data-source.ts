import { DataSource } from 'typeorm';
import { User } from './entities/user.entity';
import { Session } from './entities/session.entity';
import { Department } from './entities/department.entity';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';

export const dataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [User, Session, Department],
  logging: ['error', 'warn', 'migration'],
  synchronize: true,
  namingStrategy: new SnakeNamingStrategy(),
});
