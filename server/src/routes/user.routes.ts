import { Router } from 'express';
import {
  createUserHandler,
  deleteUserHandler,
  editUserHandler,
  getUserByIdHandler,
  getUserHandler,
  blockUserHandler,
} from '../handlers/user.handlers';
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

userRoutes.get(
  '/:id',
  authenticate,
  authorize('staff:read'),
  getUserByIdHandler,
);

userRoutes.post(
  '/',
  authenticate,
  authorize('staff:create'),
  validate('body', createUserSchema),
  createUserHandler,
);

userRoutes.put(
  '/:id',
  authenticate,
  authorize('staff:update'),
  editUserHandler,
);

userRoutes.put(
  '/:id/block',
  authenticate,
  authorize('staff:update'),
  blockUserHandler,
);

userRoutes.delete(
  '/:id',
  authenticate,
  authorize('staff:delete'),
  deleteUserHandler,
);

export default userRoutes;
