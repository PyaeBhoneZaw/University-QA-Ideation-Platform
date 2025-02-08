import { Router } from 'express';
import { validate } from '../middlewares/validate.middleware';
import { loginSchema } from '../schemas/auth.schemas';
import {
  getCurrentUserHandler,
  loginHandler,
  logoutHandler,
} from '../handlers/auth.handlers';
import { authenticate } from '../middlewares/authenticate.middleware';

const authRoutes = Router();

authRoutes.post('/login', validate('body', loginSchema), loginHandler);
authRoutes.post('/logout', logoutHandler);
authRoutes.get('/me', authenticate, getCurrentUserHandler);

export default authRoutes;
