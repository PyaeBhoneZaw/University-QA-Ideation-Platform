import { Session } from './src/entities/session.entity';
import { User } from './src/entities/user.entity';

declare global {
  namespace Express {
    interface Request {
      user?: User;
      session?: Session;
    }
  }
}
