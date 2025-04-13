import { Router } from 'express';
import {
  createUserHandler,
  deleteUserHandler,
  editUserHandler,
  getUserByIdHandler,
  getUserHandler,
  blockUserHandler,
  unblockUserHandler,
  disableUserHandler,
  enableUserHandler,
  updateUserLoginHandler,
} from '../handlers/user.handlers';
import { authenticate } from '../middlewares/authenticate.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createUserSchema,
  getUsersSchema,
  updateUserLoginSchema,
} from '../schemas/user.schemas';
import { authorize } from '../middlewares/authorize.middleware';
const userRoutes = Router();

userRoutes.use(authenticate);

userRoutes.get(
  '/',
  authorize('staff:read'),
  validate('query', getUsersSchema),
  getUserHandler,
);

userRoutes.get('/:id', authorize('staff:read'), getUserByIdHandler);

userRoutes.post(
  '/',
  authorize('staff:create'),
  validate('body', createUserSchema),
  createUserHandler,
);

userRoutes.put('/:id', authorize('staff:update'), editUserHandler);

userRoutes.post('/:id/block', authorize('staff:block'), blockUserHandler);

userRoutes.post('/:id/unblock', authorize('staff:block'), unblockUserHandler);

userRoutes.post('/:id/disable', authorize('staff:disable'), disableUserHandler);
userRoutes.post('/:id/enable', authorize('staff:disable'), enableUserHandler);

userRoutes.delete('/:id', authorize('staff:delete'), deleteUserHandler);

userRoutes.patch(
  '/:id/login',
  authenticate,
  validate('body', updateUserLoginSchema),
  updateUserLoginHandler,
);

export default userRoutes;
