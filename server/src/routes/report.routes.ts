import express from 'express';
import { authorize } from '../middlewares/authorize.middleware';
import {
  getAdminSummaryStatsHandler,
  getDepartmentDistributionHandler,
  getBrowserUsageStatsHandler,
  getAllAdminReportsHandler,
  getAllManagerReportsHandler,
  getManagerIdeaListingsHandler,
  getContributionTrendsHandler,
} from '../handlers/report.handlers';
import { authenticate } from '../middlewares/authenticate.middleware';

const router = express.Router();

// router.use(authenticate);

router.use('/admin', authorize('admin-reports:*'));

router.get('/admin/summary', getAdminSummaryStatsHandler);
router.get('/admin/departments', getDepartmentDistributionHandler);
router.get('/admin/browsers', getBrowserUsageStatsHandler);

router.get('/admin/all', getAllAdminReportsHandler);

router.get(
  '/qa-manager/all',
  // authorize('qa-manager-reports:*'),
  getAllManagerReportsHandler,
);

router.get(
  '/qa-manager/idea-listings',
  authorize('qa-manager-reports:*'),
  getManagerIdeaListingsHandler,
);

router.get(
  '/qa-manager/contribution-trends/:academicYearId',
  authorize('qa-manager-reports:*'),
  getContributionTrendsHandler,
);

export default router;
