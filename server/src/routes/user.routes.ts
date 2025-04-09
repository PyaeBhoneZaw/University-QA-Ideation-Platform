import { Router } from 'express';
import {
  createUserHandler,
  deleteUserHandler,
  editUserHandler,
  getUserByIdHandler,
  getUserHandler,
  updateUserLoginHandler,
} from '../handlers/user.handlers';
import { authenticate } from '../middlewares/authenticate.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createUserSchema, getUsersSchema, updateUserLoginSchema } from '../schemas/user.schemas';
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
userRoutes.delete(
  '/:id',
  authenticate,
  authorize('staff:delete'),
  deleteUserHandler,
);

userRoutes.patch(
  '/:id/login',
  authenticate,
  validate('body', updateUserLoginSchema),
  updateUserLoginHandler
);
export default userRoutes;

