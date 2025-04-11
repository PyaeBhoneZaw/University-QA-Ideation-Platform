import { handler } from '../utils/handler.utils';
import {
  getAdminSummaryStats,
  getDepartmentDistribution,
  getBrowserUsageStats,
} from '../services/report.service';
import {
  getIdeaListings,
  getQAManagerReports,
  getContributionTrends,
} from '../services/qa-manager-report.service';
import { ApplicationState } from '../app-state';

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

export const getAllManagerReportsHandler = handler(async (req, res) => {
  const result = await getQAManagerReports();
  res.json({
    success: true,
    result,
  });
});

export const getManagerIdeaListingsHandler = handler(async (req, res) => {
  const currentAcademicYear = (
    await ApplicationState.getInstance()
  ).getCurrentAcademicYear();
  if (!currentAcademicYear) {
    res.status(400).json({
      success: false,
      message: 'No active academic year found',
    });
    return;
  }
  const ideaListings = await getIdeaListings(
    currentAcademicYear.startDate,
    currentAcademicYear.finalDate,
  );
  res.json({
    success: true,
    result: ideaListings,
  });
});

export const getContributionTrendsHandler = handler(async (req, res) => {
  const { academicYearId } = req.params;

  if (!academicYearId) {
    res.status(400).json({
      success: false,
      message: 'Academic year ID is required',
    });
    return;
  }

  const trends = await getContributionTrends(Number(academicYearId));

  res.json({
    success: true,
    result: trends,
  });
});
