import { handler } from '../utils/handler.utils';
import {
  getQACoordinatorSummaryStats,
  getContributionByAcademicYear,
  getRecentIdeas,
  getStaffContributionsByAcademicYear,
} from '../services/report-qa-coordinator.service';
import { GetQACoordinatorReportsSchema } from '../schemas/report-qa-coordinator.schema';

export const getAllQACoordinatorReportsHandler = handler(async (req, res) => {
  const departmentId = req.user.departmentId;
  
  const [
    summaryStats,
    academicYearContributions,
    recentIdeas
  ] = await Promise.all([
    getQACoordinatorSummaryStats(departmentId),
    getContributionByAcademicYear(departmentId),
    getRecentIdeas(departmentId)
  ]);

  res.json({
    success: true,
    result: {
      summary: summaryStats,
      contributions: {
        byAcademicYear: academicYearContributions,
      },
      recentIdeas,
    }
  });
});

export const getStaffContributionsHandler = handler(async (req, res) => {
  const departmentId = req.user.departmentId;
  const { academicYearId } = req.query as { academicYearId?: number };

  const result = await getStaffContributionsByAcademicYear(departmentId, academicYearId ? Number(academicYearId) : undefined);

  res.json({
    success: true,
    result,
  });
});
