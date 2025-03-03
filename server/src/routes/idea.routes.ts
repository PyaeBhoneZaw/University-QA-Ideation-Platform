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
  uploadFileHandler,
} from '../handlers/idea.handlers';
import { authorize } from '../middlewares/authorize.middleware';
import multer from 'multer';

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

export default ideaRoutes;
