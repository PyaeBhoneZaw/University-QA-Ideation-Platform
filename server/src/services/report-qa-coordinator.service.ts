import prisma from '../prisma';
import { pinoLogger } from '../utils/logger';
import { ROLES } from '../constants/role.constants';

const logger = pinoLogger.child({ context: 'qa-coordinator-service' });

// Helper function to get month name from date
const getMonthName = (date: Date) => {
  return date.toLocaleString('default', { month: 'short' });
};

// Helper function to get active academic year
async function getActiveAcademicYear() {
  return await prisma.academicYear.findFirst({
    where: {
      isActive: true,
    },
    select: {
      id: true,
      academicYear: true,
      startDate: true,
      closureDate: true,
      finalDate: true,
    },
  });
}

export async function getQACoordinatorSummaryStats(departmentId: number) {
  try {
    const activeAcademicYear = await getActiveAcademicYear();
    if (!activeAcademicYear) {
      return {
        totalStaff: 0,
        totalIdeas: 0,
        totalComments: 0,
        categories: [],
        academicYear: null,
      };
    }

    const { startDate, finalDate } = activeAcademicYear;

    const [totalStaff, totalIdeas, totalComments, allCategories] =
      await Promise.all([
        prisma.user.count({
          where: {
            departmentId,
            role: ROLES.STAFF,
            isDeleted: false,
          },
        }),
        prisma.idea.count({
          where: {
            author: {
              departmentId,
              isDeleted: false,
            },
            createdTime: {
              gte: startDate,
              lte: finalDate,
            },
          },
        }),
        prisma.comment.count({
          where: {
            time: {
              gte: startDate,
              lte: finalDate,
            },
            author: {
              departmentId,
              isDeleted: false,
            },
          },
        }),
        prisma.category.findMany({
          where: {
            isDeleted: false,
          },
          include: {
            ideas: {
              where: {
                idea: {
                  author: {
                    departmentId,
                    isDeleted: false,
                  },
                  createdTime: {
                    gte: startDate,
                    lte: finalDate,
                  },
                },
              },
            },
          },
        }),
      ]);

    // Calculate category statistics
    const categoryStats = allCategories.map((category) => ({
      id: category.id,
      name: category.name,
      count: category.ideas.length,
    }));

    const totalIdeasForCategories = categoryStats.reduce(
      (sum, category) => sum + category.count,
      0,
    );

    // Sort categories by count descending
    const sortedCategories = [...categoryStats].sort(
      (a, b) => b.count - a.count,
    );

    // Take top 5 categories
    const topCategories = sortedCategories.slice(0, 5);

    // Calculate "Others" percentage
    const othersCount = sortedCategories
      .slice(5)
      .reduce((sum, cat) => sum + cat.count, 0);
    const othersPercentage =
      totalIdeasForCategories > 0 ?
        (othersCount / totalIdeasForCategories) * 100
      : 0;

    // Format final category data
    const formattedCategories = topCategories.map((category) => ({
      id: category.id,
      name: category.name,
      ideaCount: category.count,
      percentage:
        totalIdeasForCategories > 0 ?
          (category.count / totalIdeasForCategories) * 100
        : 0,
    }));

    // Add "Others" if there are remaining categories
    if (othersCount > 0) {
      formattedCategories.push({
        id: 0,
        name: 'Others',
        ideaCount: othersCount,
        percentage: othersPercentage,
      });
    }

    return {
      totalStaff,
      totalIdeas,
      totalComments,
      categories: formattedCategories,
      academicYear: activeAcademicYear.academicYear,
    };
  } catch (error) {
    logger.error(error, 'Error getting QA Coordinator summary stats');
    throw error;
  }
}

export async function getContributionByAcademicYear(departmentId: number) {
  try {
    const academicYears = await prisma.academicYear.findMany({
      orderBy: { startDate: 'desc' },
      select: {
        id: true,
        academicYear: true,
        startDate: true,
        closureDate: true,
        finalDate: true,
      },
    });

    const results = await Promise.all(
      academicYears.map(async (year) => {
        const ideas = await prisma.idea.findMany({
          where: {
            author: {
              departmentId,
              isDeleted: false,
            },
            createdTime: {
              gte: year.startDate,
              lte: year.finalDate,
            },
          },
          include: {
            _count: {
              select: { comments: true },
            },
          },
        });

        // Group by day (YYYY-MM-DD format)
        const dailyData = ideas.reduce(
          (acc, idea) => {
            const dateKey = idea.createdTime
              .toISOString()
              .split('T')[0] as string;

            if (!acc[dateKey]) {
              acc[dateKey] = {
                date: dateKey,
                ideas: 0,
                comments: 0,
              };
            }

            acc[dateKey].ideas += 1;
            acc[dateKey].comments += idea._count.comments;
            return acc;
          },
          {} as Record<
            string,
            { date: string; ideas: number; comments: number }
          >,
        );

        // Convert to array and sort by date
        const sortedDailyData = Object.values(dailyData).sort((a, b) => {
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        });

        return {
          academicYear: year.academicYear,
          startDate: year.startDate,
          closureDate: year.closureDate,
          dailyData: sortedDailyData,
        };
      }),
    );

    return results;
  } catch (error) {
    logger.error(error, 'Error getting daily contribution by academic year');
    throw error;
  }
}

export async function getRecentIdeas(departmentId: number, limit = 3) {
  try {
    const activeAcademicYear = await getActiveAcademicYear();
    if (!activeAcademicYear) {
      return [];
    }

    const { startDate, finalDate } = activeAcademicYear;

    return await prisma.idea.findMany({
      where: {
        author: {
          departmentId,
          isDeleted: false,
          isDisabled: false,
        },
        createdTime: {
          gte: startDate,
          lte: finalDate,
        },
        ReportedIdeas: {
          every: {
            status: {
              not: 'APPROVED',
            },
          },
        },
      },
      orderBy: { createdTime: 'desc' },
      take: limit,
      select: {
        id: true,
        title: true,
        description: true,
        createdTime: true,
        author: {
          select: {
            fullname: true,
            email: true,
          },
        },
        categories: {
          select: {
            category: {
              select: {
                name: true,
              },
            },
          },
        },
        _count: {
          select: {
            comments: true,
            votes: true,
          },
        },
      },
    });
  } catch (error) {
    logger.error(error, 'Error getting recent ideas');
    throw error;
  }
}

export async function getStaffContributionsByAcademicYear(
  departmentId: number,
  academicYearId?: number,
) {
  try {
    let academicYears;

    if (academicYearId) {
      academicYears = await prisma.academicYear.findMany({
        where: { id: academicYearId },
        orderBy: { startDate: 'desc' },
        select: {
          id: true,
          academicYear: true,
          startDate: true,
          closureDate: true,
          finalDate: true,
        },
      });
    } else {
      academicYears = await prisma.academicYear.findMany({
        orderBy: { startDate: 'desc' },
        select: {
          id: true,
          academicYear: true,
          startDate: true,
          closureDate: true,
          finalDate: true,
        },
      });
    }

    if (!academicYears.length) {
      return [];
    }

    const departmentStaff = await prisma.user.findMany({
      where: {
        departmentId,
        role: ROLES.STAFF,
        isDeleted: false,
      },
      select: {
        id: true,
        fullname: true,
        email: true,
        lastLogin: true,
      },
    });

    const results = await Promise.all(
      academicYears.map(async (year) => {
        const totalIdeas = await prisma.idea.count({
          where: {
            author: {
              departmentId,
              isDeleted: false,
            },
            createdTime: {
              gte: year.startDate,
              lte: year.finalDate,
            },
          },
        });

        const staffContributions = await Promise.all(
          departmentStaff.map(async (staff) => {
            const [ideas, comments] = await Promise.all([
              prisma.idea.count({
                where: {
                  authorId: staff.id,
                  createdTime: {
                    gte: year.startDate,
                    lte: year.finalDate,
                  },
                },
              }),
              prisma.comment.count({
                where: {
                  authorId: staff.id,
                  time: {
                    gte: year.startDate,
                    lte: year.finalDate,
                  },
                },
              }),
            ]);

            if (ideas > 0 || comments > 0) {
              return {
                staffId: staff.id,
                name: staff.fullname,
                email: staff.email,
                lastLogin: staff.lastLogin,
                ideaCount: ideas,
                commentCount: comments,
                contributionPercentage:
                  totalIdeas > 0 ? (ideas / totalIdeas) * 100 : 0,
              };
            } else {
              return null;
            }
          }),
        );

        const filteredStaffContributions = staffContributions.filter(
          (item) => item !== null,
        );

        return {
          academicYear: year.academicYear,
          startDate: year.startDate,
          closureDate: year.closureDate,
          staffContributions: filteredStaffContributions.sort(
            (a, b) => b.ideaCount - a.ideaCount,
          ),
        };
      }),
    );

    return results;
  } catch (error) {
    logger.error(error, 'Error getting staff contributions by academic year');
    throw error;
  }
}
