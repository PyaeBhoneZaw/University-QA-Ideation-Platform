import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import { validate } from '../middlewares/validate.middleware';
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
  uploadFileHandler,
} from '../handlers/idea.handlers';
import { authorize } from '../middlewares/authorize.middleware';
import multer from 'multer';
import {
  getVoteCountByIdeaIdHandler,
  getVotesByIdeaIdHandler,
  thumbsDownHandler,
  thumbsUpHandler,
} from '../handlers/vote.handlers';

const storage = multer.memoryStorage();
const upload = multer({ storage });

const ideaRoutes = Router();

// All users can view ideas
ideaRoutes.get(
  '/',
  authenticate,
  authorize('idea:read'),
  validate('query', getIdeasSchema),
  getIdeasHandler,
);

ideaRoutes.get(
  '/:id',
  authenticate,
  authorize('idea:read'),
  getIdeaByIdHandler,
);

ideaRoutes.get('/:id/vote', authenticate, getVotesByIdeaIdHandler);

ideaRoutes.get('/:id/vote/count', authenticate, getVoteCountByIdeaIdHandler);

// Only Staff can create, update, delete ideas
ideaRoutes.post(
  '/',
  authenticate,
  authorize('idea:create'),
  validate('body', createIdeaSchema),
  createIdeaHandler,
);

ideaRoutes.post('/upload', upload.single('file'), uploadFileHandler);

ideaRoutes.put(
  '/:id',
  authenticate,
  authorize('idea:update'),
  validate('body', updateIdeaSchema),
  updateIdeaHandler,
);

ideaRoutes.delete(
  '/:id',
  authenticate,
  authorize('idea:delete'),
  deleteIdeaHandler,
);

ideaRoutes.post(
  '/:id/vote/up',
  authenticate,
  authorize('vote:create'),
  thumbsUpHandler,
);

ideaRoutes.post(
  '/:id/vote/down',
  authenticate,
  authorize('vote:create'),
  thumbsDownHandler,
);

export default ideaRoutes;
