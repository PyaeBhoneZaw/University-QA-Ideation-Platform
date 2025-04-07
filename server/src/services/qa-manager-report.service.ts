import prisma from '../prisma';
import { pinoLogger } from '../utils/logger';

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
  WHERE
    i."Created_Time" >= ${startDate} AND i."Created_Time" <= ${finalDate}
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
    id: number;
    name: string;
    contributorCount: number;
  }[] = await prisma.$queryRaw`
    WITH user_ideas AS (
      select u.id as user_id, u.department_id as department_id
      from users u
      left join ideas i on u.id = i."Author_Id"
      where i."Created_Time" >= ${startDate} AND i."Created_Time" <= ${finalDate}
    )
    SELECT d.id AS id, d.name AS name, COUNT(DISTINCT ui.user_id)::INT AS "contributorCount"
    FROM departments d
    LEFT JOIN user_ideas ui ON d.id = ui.department_id
    GROUP BY d.id
    ORDER BY d.id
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
      where: {
        isActive: true,
      },
      select: {
        startDate: true,
        finalDate: true,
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
      pendingReviewIdeas,
      closureDates,
      ideasByDepartment,
      contributorsByDepartment,
      categoryDistribution,
    ] = await Promise.all([
      prisma.idea.count(),
      prisma.department.count(),
      prisma.category.count(),
      prisma.idea.count({
        where: {
          comments: {
            none: {},
          },
        },
      }),
      prisma.idea.count({
        where: {
          isAnonymous: true,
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
