import { Router } from 'express';
import { createUserHandler, getUserHandler } from '../handlers/user.handlers';
import { authenticate } from '../middlewares/authenticate.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createUserSchema } from '../schemas/user.schemas';
import { authorize } from '../middlewares/authorize.middleware';
const userRoutes = Router();

userRoutes.get('/', authenticate, authorize('student:read'), getUserHandler);

userRoutes.post(
  '/',
  authenticate,
  authorize('student:create'),
  validate('body', createUserSchema),
  createUserHandler,
);

export default userRoutes;
