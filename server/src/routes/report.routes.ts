import express from 'express';
import { authorize } from '../middlewares/authorize.middleware';
import {
  getAdminSummaryStatsHandler,
  getDepartmentDistributionHandler,
  getBrowserUsageStatsHandler,
  getAllAdminReportsHandler,
  getAllManagerReportsHandler,
} from '../handlers/report.handlers';

const router = express.Router();

router.use('/admin', authorize('admin-reports:*'));

router.get('/admin/summary', getAdminSummaryStatsHandler);
router.get('/admin/departments', getDepartmentDistributionHandler);
router.get('/admin/browsers', getBrowserUsageStatsHandler);

router.get('/admin/all', getAllAdminReportsHandler);

router.get(
  '/qa-manager/all',
  authorize('qa-manager-reports:*'),
  getAllManagerReportsHandler,
);

export default router;
