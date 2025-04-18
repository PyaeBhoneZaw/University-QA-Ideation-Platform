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

    const [totalStaff, totalIdeas, totalComments, allCategories] = await Promise.all([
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
    const categoryStats = allCategories.map(category => ({
      id: category.id,
      name: category.name,
      count: category.ideas.length,
    }));

    const totalIdeasForCategories = categoryStats.reduce(
      (sum, category) => sum + category.count,
      0
    );

    // Sort categories by count descending
    const sortedCategories = [...categoryStats].sort((a, b) => b.count - a.count);

    // Take top 5 categories
    const topCategories = sortedCategories.slice(0, 5);
    
    // Calculate "Others" percentage
    const othersCount = sortedCategories.slice(5).reduce((sum, cat) => sum + cat.count, 0);
    const othersPercentage = totalIdeasForCategories > 0 
      ? (othersCount / totalIdeasForCategories) * 100 
      : 0;

    // Format final category data
    const formattedCategories = topCategories.map(category => ({
      id: category.id,
      name: category.name,
      ideaCount: category.count,
      percentage: totalIdeasForCategories > 0 
        ? (category.count / totalIdeasForCategories) * 100 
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
        const dailyData = ideas.reduce((acc, idea) => {
          const dateKey = idea.createdTime.toISOString().split('T')[0] as string;
          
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
        }, {} as Record<string, { date: string; ideas: number; comments: number }>);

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
      })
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
        },
        createdTime: {
          gte: startDate,
          lte: finalDate,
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

export async function getStaffContributions(
  departmentId: number,
  page: number = 1,
  perPage: number = 8
) {
  try {
    const activeAcademicYear = await getActiveAcademicYear();
    if (!activeAcademicYear) {
      return {
        staff: [],
        pagination: {
          currentPage: page,
          perPage,
          totalPages: 0,
          totalStaff: 0,
        },
        academicYear: null,
      };
    }

    const { startDate, finalDate } = activeAcademicYear;
    const skip = (page - 1) * perPage;
    
    // Get total ideas in department for percentage calculation
    const totalIdeas = await prisma.idea.count({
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
    });

    const [staffMembers, totalStaff] = await Promise.all([
      prisma.user.findMany({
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
          _count: {
            select: {
              ideas: {
                where: {
                  createdTime: {
                    gte: startDate,
                    lte: finalDate,
                  },
                },
              },
              comments: {
                where: {
                  time: {
                    gte: startDate,
                    lte: finalDate,
                  },
                },
              },
            },
          },
        },
        orderBy: {
          ideas: {
            _count: 'desc',
          },
        },
        skip,
        take: perPage,
      }),
      prisma.user.count({
        where: {
          departmentId,
          role: ROLES.STAFF,
          isDeleted: false,
        },
      }),
    ]);

    // Format the response
    const staffContributions = staffMembers.map(staff => {
      const contributionPercentage = totalIdeas > 0 
        ? (staff._count.ideas / totalIdeas) * 100 
        : 0;

      return {
        id: staff.id,
        name: staff.fullname,
        email: staff.email,
        lastLogin: staff.lastLogin,
        ideaCount: staff._count.ideas,
        commentCount: staff._count.comments,
        contributionPercentage,
      };
    });

    return {
      staff: staffContributions,
      pagination: {
        currentPage: page,
        perPage,
        totalPages: Math.ceil(totalStaff / perPage),
        totalStaff,
      },
      academicYear: activeAcademicYear.academicYear,
    };
  } catch (error) {
    logger.error(error, 'Error getting staff contributions');
    throw error;
  }
}