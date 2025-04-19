import prisma from '../prisma';
import { pinoLogger } from '../utils/logger';
import { Prisma } from '@prisma/client';

const logger = pinoLogger.child({ context: 'qa-manager-report-service' });

async function getIdeasByDepartment(startDate: Date, finalDate: Date) {
  const ideasByDepartment: {
    id: number;
    name: string;
    ideasCount: number;
  }[] = await prisma.$queryRaw`
   SELECT
    d.id as id,
    d.name AS name,
    COUNT(i.id)::int AS "ideasCount"
  FROM
    "departments" d
  LEFT JOIN
    "users" u ON d.id = u.department_id
  LEFT JOIN
    "ideas" i ON u.id = i."Author_Id"
  LEFT JOIN reported_ideas ri ON i.id = ri.idea_id
  WHERE
    i."Created_Time" >= ${startDate} AND i."Created_Time" <= ${finalDate}
    AND (ri.status IS NULL OR ri.status != 'APPROVED')
  GROUP BY d.id;
  `;
  if (!ideasByDepartment.length) {
    logger.error('Ideas by department not found');
    return [];
  }
  return ideasByDepartment;
}

async function getContributorsByDepartment(startDate: Date, finalDate: Date) {
  const contributorsByDepartment: {
    departmentName: string;
    totalMember: number;
    contributors: number;
    idea: number;
    comments: number;
    contributionRate: number;
  }[] = await prisma.$queryRaw`
    WITH department_contributions AS (
      SELECT 
        d.id AS department_id,
        d.name AS department_name,
        COUNT(DISTINCT u.id)::INT AS total_member,
        COUNT(DISTINCT i.id)::INT AS total_ideas,
        COUNT(DISTINCT c.id)::INT AS total_comments,
        COUNT(DISTINCT i.id) + COUNT(DISTINCT c.id) AS total_contributions
      FROM departments d
      LEFT JOIN users u ON d.id = u.department_id
      LEFT JOIN ideas i ON u.id = i."Author_Id" AND i."Created_Time" BETWEEN ${startDate} AND ${finalDate}
      LEFT JOIN "Comment" c ON u.id = c.author_id AND c.time BETWEEN ${startDate} AND ${finalDate}
      GROUP BY d.id
    ),
    total_contributions_summary AS (
      SELECT SUM(total_contributions) AS all_contributions
      FROM department_contributions
    )
    SELECT 
      dc.department_name AS "departmentName",
      dc.total_member::INT AS "totalMember",
      dc.total_contributions::INT AS "contributors",
      dc.total_ideas::INT AS "idea",
      dc.total_comments::INT AS "comments",
      CASE 
        WHEN tcs.all_contributions = 0 THEN 0
        ELSE ROUND((dc.total_contributions::DECIMAL / tcs.all_contributions) * 100, 2)
      END AS "contributionRate"
    FROM department_contributions dc
    CROSS JOIN total_contributions_summary tcs
    ORDER BY dc.department_name;
  `;
  if (!contributorsByDepartment.length) {
    logger.error('Contributors by department not found');
    return [];
  }
  return contributorsByDepartment;
}

async function getCategoryDistribution(startDate: Date, finalDate: Date) {
  const categoryDistribution: {
    id: number;
    name: string;
    ideaCount: number;
  }[] = await prisma.$queryRaw`
    SELECT c.id AS id, c.name AS name, COUNT(ic.idea_id)::INT AS "ideaCount"
    FROM categories c
    JOIN idea_categories ic ON c.id = ic.category_id
    JOIN ideas i ON ic.idea_id = i.id
    WHERE i."Created_Time" >= ${startDate} AND i."Created_Time" <= ${finalDate}
    GROUP BY c.id
  `;
  if (!categoryDistribution.length) {
    logger.error('Category distribution not found');
    return [];
  }
  return categoryDistribution;
}

/**
 * Get QA Manager Reports
 * Includes total ideas submitted, active departments, categories, ideas without comments,
 * anonymous ideas, pending review, closure date, and final closure date.
 */
export async function getQAManagerReports() {
  try {
    const activeAcademicYear = await prisma.academicYear.findFirst({
      select: {
        startDate: true,
        finalDate: true,
      },
      orderBy: {
        startDate: 'desc',
      },
    });

    if (!activeAcademicYear) {
      throw new Error('No active academic year found');
    }

    const { startDate, finalDate } = activeAcademicYear;

    const [
      totalIdeas,
      activeDepartments,
      categories,
      ideasWithoutComments,
      anonymousIdeas,
      anonymousComments,
      pendingReviewIdeas,
      closureDates,
      ideasByDepartment,
      contributorsByDepartment,
      categoryDistribution,
    ] = await Promise.all([
      prisma.idea.count({
        where: { createdTime: { gte: startDate, lte: finalDate } },
      }),
      prisma.department.count(),
      prisma.category.count({
        where: {
          isDeleted: false,
        },
      }),
      prisma.idea.count({
        where: {
          comments: {
            none: {},
          },
          createdTime: {
            gte: startDate,
            lte: finalDate,
          },
          ReportedIdeas: {
            none: {
              status: 'APPROVED',
            },
          },
        },
      }),
      prisma.idea.count({
        where: {
          isAnonymous: true,
          createdTime: {
            gte: startDate,
            lte: finalDate,
          },
          ReportedIdeas: {
            none: {
              status: 'APPROVED',
            },
          },
        },
      }),
      prisma.comment.count({
        where: {
          isAnonymous: true,
          time: {
            gte: startDate,
            lte: finalDate,
          },
          idea: {
            ReportedIdeas: {
              none: {
                status: 'APPROVED',
              },
            },
          },
        },
      }),
      prisma.reportedIdeas.count({
        where: {
          status: 'PENDING',
        },
      }),
      prisma.academicYear.findFirst({
        where: {
          isActive: true,
        },
        select: {
          closureDate: true,
          finalDate: true,
        },
      }),
      getIdeasByDepartment(startDate, finalDate),
      getContributorsByDepartment(startDate, finalDate),
      getCategoryDistribution(startDate, finalDate),
    ]);

    return {
      totalIdeas,
      activeDepartments,
      categories,
      ideasWithoutComments,
      anonymousIdeas,
      anonymousComments,
      pendingReviewIdeas,
      closureDate: closureDates?.closureDate || null,
      finalClosureDate: closureDates?.finalDate || null,
      ideasByDepartment,
      contributorsByDepartment,
      categoryDistribution,
    };
  } catch (error) {
    logger.error(error, 'Error generating QA Manager reports');
    throw error;
  }
}

export async function getIdeaListings(startDate: Date, finalDate: Date) {
  const ideaListings: {
    ideaId: number;
    title: string;
    authorName: string;
    departmentName: string;
    departmentId: number;
    categories: string[];
    engagementPercentage: number;
  }[] = await prisma.$queryRaw`
    WITH idea_engagements AS (
      SELECT 
        i.id AS idea_id,
        i.title,
        u.fullname AS author_name,
        d.name AS department_name,
        d.id AS department_id,
        ARRAY_AGG(DISTINCT c.name) AS categories,
        COUNT(DISTINCT v.id) + COUNT(DISTINCT cm.id) AS total_engagements
      FROM ideas i
      LEFT JOIN users u ON i."Author_Id" = u.id
      LEFT JOIN departments d ON u.department_id = d.id
      LEFT JOIN idea_categories ic ON i.id = ic.idea_id
      LEFT JOIN categories c ON ic.category_id = c.id
      LEFT JOIN "Vote" v ON i.id = v.idea_id
      LEFT JOIN "Comment" cm ON i.id = cm.idea_id
      LEFT JOIN reported_ideas ri ON i.id = ri.idea_id
      WHERE i."Created_Time" BETWEEN ${startDate} AND ${finalDate}
      AND (ri.status IS NULL OR ri.status != 'APPROVED')
      GROUP BY i.id, u.fullname, d.name, d.id
    ),
    total_engagements_summary AS (
      SELECT SUM(total_engagements) AS all_engagements
      FROM idea_engagements
    )
    SELECT 
      ie.idea_id AS "ideaId",
      ie.title,
      ie.author_name AS "authorName",
      ie.department_name AS "departmentName",
      ie.department_id AS "departmentId",
      ie.categories,
      ie.total_engagements::INT AS "totalEngagements",
      tes.all_engagements::INT AS "allEngagements",
      CASE 
        WHEN tes.all_engagements = 0 THEN 0
        ELSE ROUND((ie.total_engagements::DECIMAL / tes.all_engagements) * 100, 2)
      END AS "engagementPercentage"
    FROM idea_engagements ie
    CROSS JOIN total_engagements_summary tes
    ORDER BY "engagementPercentage" DESC;
  `;
  if (!ideaListings.length) {
    logger.error('No ideas found for the given date range');
    return [];
  }
  return ideaListings;
}

export async function getContributionTrends(academicYearId: number) {
  const academicYear = await prisma.academicYear.findUnique({
    where: { id: academicYearId },
    select: { startDate: true, finalDate: true },
  });

  if (!academicYear) {
    throw new Error('Academic year not found');
  }

  const { startDate, finalDate } = academicYear;

  logger.info(
    { startDate, finalDate },
    'Fetching contribution trends for academic year',
  );

  const dailyContributions: {
    date: Date;
    ideaCount: number;
    commentCount: number;
  }[] = await prisma.$queryRaw`
    WITH date_series AS (
      SELECT generate_series(${startDate}::date, ${finalDate}::date, '1 day'::interval) AS date
    ),
    daily_ideas AS (
      SELECT 
        DATE(i."Created_Time") AS date,
        COUNT(i.id)::INT AS idea_count
      FROM ideas i
      WHERE i."Created_Time"::date BETWEEN ${startDate}::date AND ${finalDate}::date
      GROUP BY DATE(i."Created_Time")
    ),
    daily_comments AS (
      SELECT 
        DATE(c.time) AS date,
        COUNT(c.id)::INT AS comment_count
      FROM "Comment" c
      WHERE c.time::date BETWEEN ${startDate}::date AND ${finalDate}::date
      GROUP BY DATE(c.time)
    )
    SELECT 
      ds.date::date,
      COALESCE(di.idea_count, 0) AS "ideaCount",
      COALESCE(dc.comment_count, 0) AS "commentCount"
    FROM date_series ds
    LEFT JOIN daily_ideas di ON ds.date = di.date
    LEFT JOIN daily_comments dc ON ds.date = dc.date
    ORDER BY ds.date::date;
  `;

  return dailyContributions;
}
