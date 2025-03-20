import { Prisma } from '@prisma/client';
import { ROLES } from '../constants/role.constants';
import { IdeaNotFoundError } from '../errors/idea.errors';
import prisma from '../prisma';
import {
  CreateIdeaSchema,
  GetIdeasSchema,
  UpdateIdeaSchema,
} from '../schemas/idea.schemas';
import { AppError } from '../utils/errors.utils';
import { pinoLogger } from '../utils/logger';
import { emailService } from './email.service';
import { assertAndReturnAcademicYear } from '../utils/academic-year.utils';
import exphbs from 'express-handlebars';
import { generateTemplateString } from '../lib/hbs';

const ideaValidator = Prisma.validator<Prisma.IdeaDefaultArgs>()({
  include: {
    author: {
      select: {
        id: true,
        email: true,
        fullname: true,
        role: true,
        phone: true,
        departmentId: true,
      },
    },
    categories: {
      include: {
        category: true,
      },
    },
    _count: {
      select: {
        comments: true,
      },
    },
    votes: {
      select: {
        type: true,
        userId: true,
      },
    },
  },
});

type DbIdea = Prisma.IdeaGetPayload<typeof ideaValidator>;

export const createIdea = async (data: CreateIdeaSchema, authorId: number) => {
  const idea = await prisma.idea.create({
    data: {
      title: data.title,
      description: data.description,
      isAnonymous: data.isAnonymous,
      authorId: authorId,
      attachedFile: data.attachedFile,
      views: 0, // Default views count as 0 when creating a new idea
      comments: {
        create: [], // Start with no comments for the new idea
      },
      categories: {
        create: data.categoryIds.map((categoryId) => ({
          category: {
            connect: { id: categoryId },
          },
        })),
      },
    },
    include: {
      author: {
        select: {
          id: true,
          email: true,
          fullname: true,
          role: true,
          phone: true,
          departmentId: true,
        },
      },
      categories: {
        include: {
          category: true,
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

  // If the idea has an associated department, send a notification email
  if (idea.author.departmentId) {
    await sendCreatedEmail({
      author: idea.author,
      idea: {
        ...idea,
        categories: idea.categories.map((c) => c.category.name),
        description: idea.description ?? '',
      },
      departmentId: idea.author.departmentId,
    });
  }

  return idea;
};

export const getIdeas = async (query: GetIdeasSchema, userId: number) => {
  const academicYear = await assertAndReturnAcademicYear();
  let orderBy: any = [];
  if (query.orderStrategy === 'mostComments') {
    orderBy.push({
      comments: {
        _count: 'desc',
      },
    });
  } else if (query.orderStrategy === 'popular') {
    orderBy.push({
      votes: {
        _count: 'desc',
      },
    });
  } else if (query.orderStrategy === 'mostViewed') {
    orderBy.push({
      views: 'desc',
    });
  }

  const where: Prisma.IdeaWhereInput = {
    createdTime: {
      gte: academicYear.startDate,
      lte: academicYear.finalDate,
    },
  };

  if (query.isAnonymous) {
    where.isAnonymous = true;
  }

  if (query.noComments) {
    where.comments = {
      none: {},
    };
  }

  if (query.categoryIds) {
    where.categories = {
      some: {
        categoryId: {
          in: query.categoryIds,
        },
      },
    };
  }

  if (query.departmentId) {
    where.author = {
      departmentId: query.departmentId,
    };
  }
  orderBy.push({
    createdTime: 'desc',
  });
  // Corrected Prisma query to support pagination, ordering, and including views and comments
  const ideasPromise = prisma.idea.findMany({
    // commented out for client-side pagination
    // take: query.limit,
    // skip: query.offset,
    orderBy,
    where,
    ...ideaValidator,
  });

  const countPromise = prisma.idea.count();
  const [ideasWithVotes, count] = await Promise.all([
    ideasPromise,
    countPromise,
  ]);

  const ideas = ideasWithVotes.map((i) => mapIdea({ ...i, userId }));

  return {
    ideas,
    totalCount: count,
    nextPage: query.offset + query.limit < count ? query.page + 1 : null, // Pagination logic
  };
};

export const deleteIdea = async (id: number, currentUserId: number) => {
  const idea = await prisma.idea.findUnique({
    where: { id },
    include: { author: true },
  });

  if (!idea) {
    throw new IdeaNotFoundError(id);
  }

  // Check if the user is the author of the idea
  if (idea.authorId !== currentUserId) {
    throw new AppError('You can only delete your own ideas', 403);
  }

  await prisma.idea.delete({
    where: { id },
  });
  return idea;
};

export const updateIdea = async (
  id: number,
  data: UpdateIdeaSchema,
  currentUserId: number,
) => {
  const idea = await prisma.idea.findUnique({
    where: { id },
    include: { author: true },
  });

  if (!idea) {
    throw new IdeaNotFoundError(id);
  }

  // Check if the user is the author of the idea
  if (idea.authorId !== currentUserId) {
    throw new AppError('You can only update your own ideas', 403);
  }

  const updatedIdea = await prisma.idea.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description,
      isAnonymous: data.isAnonymous,
      attachedFile: data.attachedFile,
      views: idea.views, // Maintain the current views count (views are not typically updated in an idea update)
      categories: {
        deleteMany: {}, // Remove previous categories
        create: data.categoryIds.map((categoryId) => ({
          category: {
            connect: { id: categoryId }, // Reassign the categories based on the new data
          },
        })),
      },
    },
    include: {
      author: {
        select: {
          id: true,
          email: true,
          fullname: true,
          role: true,
          phone: true,
          departmentId: true,
        },
      },
      categories: {
        include: {
          category: true,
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

  return updatedIdea;
};

export const getIdeaById = async (id: number, userId: number) => {
  // Fetch the idea by its ID
  const idea = await prisma.idea.findUnique({
    where: { id },
    ...ideaValidator,
  });

  if (!idea) {
    throw new IdeaNotFoundError(id);
  }

  // Increment the view count by 1
  await prisma.idea.update({
    where: { id },
    data: {
      views: idea.views + 1, // Increase the current view count by 1
    },
  });

  // Return the updated idea
  return mapIdea({ ...idea, userId });
};

// 1. Get Ideas posted anonymously
export const getAnonymousIdeas = async () => {
  return await prisma.idea.findMany({
    where: {
      isAnonymous: true,
    },
    include: {
      author: {
        select: {
          id: true,
          email: true,
          fullname: true,
          role: true,
          phone: true,
          departmentId: true,
        },
      },
      categories: {
        include: {
          category: true,
        },
      },
      comments: true,
    },
  });
};

// 2. Get Ideas with no comments
export const getIdeasWithNoComments = async () => {
  return await prisma.idea.findMany({
    where: {
      comments: {
        none: {}, // Prisma way to check if the related comments are empty
      },
    },
    include: {
      author: {
        select: {
          id: true,
          email: true,
          fullname: true,
          role: true,
          phone: true,
          departmentId: true,
        },
      },
      categories: {
        include: {
          category: true,
        },
      },
      comments: true,
    },
  });
};

// 3. Get Ideas with the most comments
export const getIdeasWithMostComments = async () => {
  return await prisma.idea.findMany({
    orderBy: {
      comments: {
        _count: 'desc', // Sort by comment count
      },
    },
    include: {
      author: {
        select: {
          id: true,
          email: true,
          fullname: true,
          role: true,
          phone: true,
          departmentId: true,
        },
      },
      categories: {
        include: {
          category: true,
        },
      },
      comments: true,
    },
  });
};

// 4. Get Ideas by Department ID
export const getIdeasByDepartment = async (departmentId: number) => {
  return await prisma.idea.findMany({
    where: {
      author: {
        departmentId: departmentId, // Filter by departmentId
      },
    },
    include: {
      author: {
        select: {
          id: true,
          email: true,
          fullname: true,
          role: true,
          phone: true,
          departmentId: true,
        },
      },
      categories: {
        include: {
          category: true,
        },
      },
      comments: true,
    },
  });
};

// 5. Get Most Popular Ideas (Based on votes)
export const getMostPopularIdeas = async () => {
  // Fetch all ideas with their votes
  const ideas = await prisma.idea.findMany({
    include: {
      author: {
        select: {
          id: true,
          email: true,
          fullname: true,
          role: true,
          phone: true,
          departmentId: true,
        },
      },
      categories: {
        include: {
          category: true,
        },
      },
      comments: true,
      votes: true, // Include votes
    },
  });

  // Calculate total votes for each idea
  const ideasWithVotes = ideas.map((idea) => {
    const totalVotes = idea.votes.length;
    return {
      ...idea,
      totalVotes,
    };
  });

  // Sort ideas by total votes (descending order)
  const sortedIdeas = ideasWithVotes.sort(
    (a, b) => b.totalVotes - a.totalVotes,
  );

  return sortedIdeas;
};

// 6. Get Most Viewed Ideas
export const getMostViewedIdeas = async () => {
  return await prisma.idea.findMany({
    orderBy: {
      views: 'desc', // Sort by views
    },
    include: {
      author: {
        select: {
          id: true,
          email: true,
          fullname: true,
          role: true,
          phone: true,
          departmentId: true,
        },
      },
      categories: {
        include: {
          category: true,
        },
      },
      comments: true,
    },
  });
};

export const getIdeasByCategory = async (categoryId: number) => {
  // Fetch ideas for the specified category
  const ideas = await prisma.idea.findMany({
    where: {
      categories: {
        some: {
          categoryId: categoryId, // Filter by categoryId
        },
      },
    },
    include: {
      author: {
        select: {
          id: true,
          email: true,
          fullname: true,
          role: true,
          phone: true,
          departmentId: true,
        },
      },
      categories: {
        include: {
          category: true,
        },
      },
      comments: true,
      votes: true,
    },
  });

  // Add totalVotes to each idea (safe even if votes is undefined)
  const ideasWithVotes = ideas.map((idea) => ({
    ...idea,
    totalVotes: idea.votes?.length || 0,
  }));

  return ideasWithVotes; // Return the array (even if empty)
};

type SendCreatedEmailArg = {
  author: {
    id: number;
    fullname: string;
  };
  idea: {
    id: number;
    title: string;
    categories: string[];
    description: string;
  };
  departmentId: number;
};

/**
 * @description
 * This function sends an email to the QA Coordinator
 * of the department of the author of the idea.
 *
 * It finds the QA Coordinator first and then sends the email.
 */
async function sendCreatedEmail({
  author,
  idea,
  departmentId,
}: SendCreatedEmailArg) {
  const logger = pinoLogger.child({ context: 'sendCreatedEmail' });
  try {
    const qaCoordinator = await prisma.user.findFirst({
      where: {
        role: ROLES.QA_COOR,
        departmentId,
      },
    });
    if (!qaCoordinator) return;
    const html = await generateTemplateString('new-idea-email.hbs', {
      userName: author.fullname,
      ideaTitle: idea.title,
      avatarUrl:
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAM1BMVEX///+ZmZmVlZXZ2dmQkJDk5OS8vLzo6OjS0tK1tbXz8/P7+/v39/fs7OykpKTHx8eqqqq8lpdBAAAEZUlEQVR4nO1b2ZasIAyUiCLt+v9fe1unZ7pdoBJA23Mu9S4WIQkhS1FkZGRkZGRkZGRkZGRcgO7R98ZUVWVM/+i+zeYJ09R2GhS9oIbJ1o35Hp9HNQ5aP4lsQFrrYaweX6BU1QPpHaE/aBrq6lpG/ag8hP4kpsa+KNqLKFkFGb14KdtfQslMmsfoJa7pfLXv2FL6kNa5bqId98bGoEXjiYplpgBKM/R0mmo12OLctM4RVmfDKT1B9gRWlVTBd6xUcmdaxjH6QZmWUxMpph9Qcz9OaVk1Eh/uhU7GqklFSaWTVZlMTgurJNpesX71G3kykMAztAxGWtmxKctmtApLlVT0/dxCP/6MAj72XuEogmwsqRH9QttNvGQskhaNcZwM+AEdeWno/XVUzNCCWIXUYVhpwBHSFHM5o8MbHO+ox+D/LuYAO8CJnOG3QV+GWyCwPJ8fLMGnwRZo/LtVk+9jFDmHvnGQlnttqEe6Hsap97sDdALg7APdgvUuCuPIU7SqB5wUSKs80PchohqBMx/QAmf4KrRRKP4aXZtyThW69eBG0XWg5YEV2ieOa2FkX0s5oduLIylEynVzOlHBUC36+BRJzw+uiBUdx6xS+xsgqViXwFliA8azCmgEdL5P+5NxQmGwwubHeOprWajAeKiDmBZF0px9bQC9sUJvXc67mmSeipW18+lpi9VcMSz4E93EWdJn0tilzAtMklAd+vPXos4DBMHUL0Q+nWHOP3CwYicjJTEVeiEBVvwEqcQn8ElRvVOLrmYntNwPxwPA6/hj3WkjrBLfUO+PJVeygNTTL6vRvMTVmZGRobqC1JznGGw9jrUdhBUAESnG1bddnptcjCAlWZ82kHx6hvWRXmr+K8wdAdxyl4gUz3mSsmX/2MUKbdeXVvEkJnGejGuGyPqjBMugJbpm8IVM2/zrHgaHGqILGabLBlbdAPpRWZLDH+RRzUykgiy8MMjzhsOSUpQ3UheGw17vKSr5+CIG4cPB88SS5iU8mRLhE8v9kpQX7JwnSNLHqCs7oQNSXcnWcsQJ4s0tcHgGcYLD5dODKoiOOqY4FXTsqYSOJflih0ajA0sq3eFiAVJPKCiHqALWOXrjBtekD7RKh+zwIKYKrKfMOAg7guogu8s0pnS481WBxbVdwSim9JtssW3ai8I5Fe12rVBV2BYhI1Rqv8PgRsu1VoU7hBlrpxDRMLEubMf1OKw9TERhe20zcV1GqwAman/tdA6pqGaJlSWnIxXXVrJShWSkYhtwPh9JcT1i79RsfKvSR1MX1WUE3i5hSNAa+3HBb5M+ErxXSdIYe8dGwXStpwundI2eN2w+vWebbipWKeU0o4xtR5+RuPU7RZP8cMLE0R3HCYooIyTdnDWlEjyiQmeOGYUN86hTh3mKW449zZANiKkrBsRm8Efp9FWjdAst5tBhfR2lBfN4ppsXfWE8c8FrkFVtz5Loa4OsL9xt5PcPy3B0daPh6IyMjIyMjIyMjIyM/wD/AKrlLaHofErWAAAAAElFTkSuQmCC',
      categories: idea.categories,
      shortDescription: idea.description.slice(0, 100),
      viewUrl: 'https://bond-ewsd7.netlify.app',
    });

    logger.info(`Sending email to QA Coordinator ${qaCoordinator.email}`);
    await emailService.sendEmail({
      subject: `New Idea Created by ${author.fullname}`,
      to: qaCoordinator.email,
      from: 'no-reply@ewsd.com',
      html,
    });
  } catch (error) {
    logger.error(
      error,
      'There was an error while sending email to QA Coordinator',
    );
  }
}

function mapIdea(payload: DbIdea & { userId?: number }) {
  const upvotes = payload.votes.filter((vote) => vote.type === 'UP').length;
  const downvotes = payload.votes.filter((vote) => vote.type === 'DOWN').length;

  const { votes, _count: _, ...ideaWithoutVotes } = payload;
  const userVote =
    payload.votes.find((vote) => vote.userId === payload.userId) || null;
  return {
    ...ideaWithoutVotes,
    upCount: upvotes,
    downCount: downvotes,
    commentCount: payload._count.comments,
    userVote: userVote,
  };
}
