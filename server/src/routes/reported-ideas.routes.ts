import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authorize } from '../middlewares/authorize.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  reportIdeaSchema,
  updateReportedIdeaStatusSchema,
} from '../schemas/reported-ideas.schemas';
import {
  reportIdeaHandler,
  getReportedIdeasHandler,
  updateReportedIdeaStatusHandler,
  getReportedIdeaByIdHandler,
} from '../handlers/reported-ideas.handlers';

const reportedIdeasRoutes = Router();

reportedIdeasRoutes.post(
  '/',
  authenticate,
  authorize('reportedIdea:create'),
  validate('body', reportIdeaSchema),
  reportIdeaHandler,
);

reportedIdeasRoutes.get(
  '/',
  authenticate,
  authorize('reportedIdea:read'),
  getReportedIdeasHandler,
);

reportedIdeasRoutes.get(
  '/:id',
  authenticate,
  authorize('reportedIdea:read'),
  getReportedIdeaByIdHandler,
);

reportedIdeasRoutes.put(
  '/:id/status',
  authenticate,
  authorize('reportedIdea:update'),
  validate('body', updateReportedIdeaStatusSchema),
  updateReportedIdeaStatusHandler,
);

export default reportedIdeasRoutes;
