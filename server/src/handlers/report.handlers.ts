import { handler } from '../utils/handler.utils';
import {
  getAdminSummaryStats,
  getDepartmentDistribution,
  getBrowserUsageStats,
} from '../services/report.service';

export const getAdminSummaryStatsHandler = handler(async (req, res) => {
  const result = await getAdminSummaryStats();
  res.json({
    success: true,
    result,
  });
});

export const getDepartmentDistributionHandler = handler(async (req, res) => {
  const result = await getDepartmentDistribution();
  res.json({
    success: true,
    result,
  });
});

export const getBrowserUsageStatsHandler = handler(async (req, res) => {
  const result = await getBrowserUsageStats();
  res.json({
    success: true,
    result,
  });
});

export const getAllAdminReportsHandler = handler(async (req, res) => {
  const [summaryStats, departmentDistribution, browserUsageStats] =
    await Promise.all([
      getAdminSummaryStats(),
      getDepartmentDistribution(),
      getBrowserUsageStats(),
    ]);

  res.json({
    success: true,
    result: {
      summaryStats,
      departmentDistribution,
      browserUsageStats,
    },
  });
});

