import { dataSource } from '../data-source';
import { Session } from '../entities/session.entity';

export const sessionRepository = dataSource.getRepository(Session);
