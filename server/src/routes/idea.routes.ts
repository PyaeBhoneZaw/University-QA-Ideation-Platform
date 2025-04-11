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
  getAnonymousIdeasHandler,
  getIdeasWithNoCommentsHandler,
  getIdeasWithMostCommentsHandler,
  getIdeasByDepartmentHandler,
  getMostPopularIdeasHandler,
  getMostViewedIdeasHandler,
  getIdeasByCategoryHandler,
  downloadIdeaAttachmentHandler,
  downloadIdeasCsvHandler,
  downloadIdeasHandler,
} from '../handlers/idea.handlers';
import { authorize } from '../middlewares/authorize.middleware';
import multer from 'multer';
import {
  getVoteCountByIdeaIdHandler,
  getVotesByIdeaIdHandler,
  thumbsDownHandler,
  thumbsUpHandler,
} from '../handlers/vote.handlers';
import { checkClosureDate } from '../middlewares/check-closure-date.middleware';
import { checkBlockedUser } from '../middlewares/check-block-user.middleware';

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

ideaRoutes.get('/:id/vote', authenticate, getVotesByIdeaIdHandler);

ideaRoutes.get('/:id/vote/count', authenticate, getVoteCountByIdeaIdHandler);

// Only Staff can create, update, delete ideas
ideaRoutes.post(
  '/',
  authenticate,
  authorize('idea:create'),
  checkBlockedUser('ideas'),
  checkClosureDate({
    dateType: 'closureDate',
    error: 'Idea submission is closed',
  }),
  validate('body', createIdeaSchema),
  createIdeaHandler,
);

ideaRoutes.post(
  '/upload',
  authenticate,
  authorize(['idea:create', 'idea:update']),
  checkBlockedUser('ideas'),
  upload.single('file'),
  uploadFileHandler,
);

ideaRoutes.put(
  '/:id',
  authenticate,
  authorize('idea:update'),
  checkBlockedUser('ideas'),
  checkClosureDate({
    dateType: 'closureDate',
    error: 'Idea submission is closed',
  }),
  validate('body', updateIdeaSchema),
  updateIdeaHandler,
);

ideaRoutes.delete(
  '/:id',
  authenticate,
  authorize('idea:delete'),
  checkClosureDate({
    dateType: 'closureDate',
    error: 'Idea submission is closed',
  }),
  deleteIdeaHandler,
);

// Additional routes for new features

// Get ideas posted anonymously
ideaRoutes.get(
  '/anonymous',
  authenticate,
  authorize('idea:read'),
  getAnonymousIdeasHandler,
);

// Get ideas with no comments
ideaRoutes.get(
  '/no-comments',
  authenticate,
  authorize('idea:read'),
  getIdeasWithNoCommentsHandler,
);

// Get ideas with the most comments
ideaRoutes.get(
  '/most-comments',
  authenticate,
  authorize('idea:read'),
  getIdeasWithMostCommentsHandler,
);

// Get ideas by department ID
ideaRoutes.get(
  '/by-department',
  authenticate,
  authorize('idea:read'),
  getIdeasByDepartmentHandler,
);

// Get most popular ideas based on votes
ideaRoutes.get(
  '/most-popular',
  authenticate,
  authorize('idea:read'),
  getMostPopularIdeasHandler,
);

// Get the most viewed ideas
ideaRoutes.get(
  '/most-viewed',
  authenticate,
  authorize('idea:read'),
  getMostViewedIdeasHandler,
);

ideaRoutes.get(
  '/download',
  authenticate,
  authorize('idea:download'),
  downloadIdeasHandler,
);

ideaRoutes.get(
  '/:id',
  authenticate,
  authorize('idea:read'),
  getIdeaByIdHandler,
);

ideaRoutes.get(
  '/:id/attachments/download',
  authenticate,
  downloadIdeaAttachmentHandler,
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

// get ideas by category
ideaRoutes.get(
  '/by-category/:categoryId',
  authenticate,
  authorize('idea:read'),
  getIdeasByCategoryHandler,
);

export default ideaRoutes;
