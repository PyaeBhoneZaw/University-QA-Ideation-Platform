import { Router } from 'express';
import { createUserHandler, getUserHandler } from '../handlers/user.handlers';
import { authenticate } from '../middlewares/authenticate.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createUserSchema, getUsersSchema } from '../schemas/user.schemas';
import { authorize } from '../middlewares/authorize.middleware';
const userRoutes = Router();

userRoutes.get(
  '/',
  authenticate,
  authorize('staff:read'),
  validate('query', getUsersSchema),
  getUserHandler,
);

userRoutes.post(
  '/',
  authenticate,
  authorize('staff:create'),
  validate('body', createUserSchema),
  createUserHandler,
);

export default userRoutes;
