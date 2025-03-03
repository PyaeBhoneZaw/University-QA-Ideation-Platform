import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import { validate } from '../middlewares/validate.middleware';
import { checkRole } from '../middlewares/role.middleware';
import {
  createIdeaSchema,
  getIdeasSchema,
  updateIdeaSchema,
} from '../schemas/idea.schemas';
import {
  createIdeaHandler,
  getIdeasHandler,
  deleteIdeaHandler,
  updateIdeaHandler,
  getIdeaByIdHandler,
} from '../handlers/idea.handlers';

const ideaRoutes = Router();

// All users can view ideas
ideaRoutes.get(
  '/',
  authenticate,
  validate('query', getIdeasSchema),
  getIdeasHandler,
);

ideaRoutes.get(
  '/:id',
  authenticate,
  getIdeaByIdHandler,
);

// Only Staff can create, update, delete ideas
ideaRoutes.post(
  '/',
  authenticate,
  checkRole(['Staff']),
  validate('body', createIdeaSchema),
  createIdeaHandler,
);

ideaRoutes.put(
  '/:id',
  authenticate,
  checkRole(['Staff']),
  validate('body', updateIdeaSchema),
  updateIdeaHandler,
);

ideaRoutes.delete(
  '/:id',
  authenticate,
  checkRole(['Staff']),
  deleteIdeaHandler,
);

export default ideaRoutes; 