import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authorize } from '../middlewares/authorize.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createCommentSchema,
  getCommentsSchema,
} from '../schemas/comment.schemas';
import {
  createCommentHandler,
  getCommentsHandler,
} from '../handlers/comment.handlers';

const commentRoutes = Router();

commentRoutes.post(
  '/',
  authenticate,
  authorize('comment:create'),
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

export default commentRoutes;
