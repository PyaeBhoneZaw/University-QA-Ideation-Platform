import express from 'express';
import { authorize } from '../middlewares/authorize.middleware';
import {
  getAllQACoordinatorReportsHandler,
  getStaffContributionsHandler,
} from '../handlers/report-qa-coordinator.handler';
import { validate } from '../middlewares/validate.middleware';
import { paginationSchema } from '../utils/pagination.utils';

const router = express.Router();

router.use('/qa-coordinator', authorize('qa-reports:*'));

router.get('/qa-coordinator/all', getAllQACoordinatorReportsHandler);

router.get(
  '/qa-coordinator/staff-contributions',
  validate('query', paginationSchema),
  getStaffContributionsHandler
);
export default router;