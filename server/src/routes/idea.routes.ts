import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createIdeaSchema,
  getIdeasSchema,
  updateIdeaSchema,
} from '../schemas/idea.schemas';
import { authorize } from '../middlewares/authorize.middleware';
import {
  createIdeaHandler,
  getIdeasHandler,
  deleteIdeaHandler,
  updateIdeaHandler,
  getIdeaByIdHandler,
} from '../handlers/idea.handlers';

const ideaRoutes = Router();

ideaRoutes.post(
  '/',
  authenticate,
  authorize('idea:create'),
  validate('body', createIdeaSchema),
  createIdeaHandler,
);

ideaRoutes.get(
  '/',
  authenticate,
  authorize('idea:read'),
  validate('query', getIdeasSchema),
  getIdeasHandler,
);

ideaRoutes.delete(
  '/:id',
  authenticate,
  authorize('idea:delete'),
  deleteIdeaHandler,
);

ideaRoutes.put(
  '/:id',
  authenticate,
  authorize('idea:update'),
  validate('body', updateIdeaSchema),
  updateIdeaHandler,
);

ideaRoutes.get(
  '/:id',
  authenticate,
  authorize('idea:read'),
  getIdeaByIdHandler,
);

export default ideaRoutes; 