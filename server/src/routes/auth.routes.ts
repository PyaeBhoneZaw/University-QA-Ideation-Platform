import { Router } from 'express';
import { validate } from '../middlewares/validate.middleware';
import { loginSchema, updatePasswordSchema } from '../schemas/auth.schemas';
import {
  getCurrentUserHandler,
  loginHandler,
  logoutHandler,
  resetPasswordHandler,
  updatePasswordHandler,
} from '../handlers/auth.handlers';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authorize } from '../middlewares/authorize.middleware';

const authRoutes = Router();

authRoutes.post('/login', validate('body', loginSchema), loginHandler);
authRoutes.post('/logout', logoutHandler);
authRoutes.get('/me', authenticate, getCurrentUserHandler);
authRoutes.post(
  '/reset/:userId',
  authenticate,
  authorize('password:*'),
  resetPasswordHandler,
);
authRoutes.post(
  '/update-password',
  authenticate,
  authorize('password:*'),
  validate('body', updatePasswordSchema),
  updatePasswordHandler,
);

export default authRoutes;
