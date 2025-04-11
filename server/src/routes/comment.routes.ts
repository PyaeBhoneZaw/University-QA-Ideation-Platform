import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authorize } from '../middlewares/authorize.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createCommentSchema,
  editCommentSchema,
  getCommentsSchema,
} from '../schemas/comment.schemas';
import {
  createCommentHandler,
  deleteCommentHandler,
  editCommentHandler,
  getCommentByIdHandler,
  getCommentsHandler,
} from '../handlers/comment.handlers';
import { checkClosureDate } from '../middlewares/check-closure-date.middleware';
import { checkBlockedUser } from '../middlewares/check-block-user.middleware';

const commentRoutes = Router();

commentRoutes.post(
  '/',
  authenticate,
  authorize('comment:create'),
  checkBlockedUser('comments'),
  checkClosureDate({
    dateType: 'closureDate',
    error: 'The operations are closed for this academic year',
  }),
  validate('body', createCommentSchema),
  createCommentHandler,
);

commentRoutes.get(
  '/',
  authenticate,
  authorize('comment:read'),
  validate('query', getCommentsSchema),
  getCommentsHandler,
);

commentRoutes.get(
  '/:id',
  authenticate,
  authorize('comment:read'),
  getCommentByIdHandler,
);

commentRoutes.put(
  '/:id',
  authenticate,
  authorize('comment:update'),
  checkBlockedUser('comments'),
  checkClosureDate({
    dateType: 'closureDate',
    error: 'The operations are closed for this academic year',
  }),
  validate('body', editCommentSchema),
  editCommentHandler,
);

commentRoutes.delete(
  '/:id',
  authenticate,
  authorize('comment:delete'),
  deleteCommentHandler,
);

export default commentRoutes;
