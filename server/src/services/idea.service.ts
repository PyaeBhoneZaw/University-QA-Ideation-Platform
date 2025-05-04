import { Prisma } from '@prisma/client';
import { Role, ROLES } from '../constants/role.constants';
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
import JSZip from 'jszip';
import { format } from 'fast-csv';
import { supabase } from '../lib/supabase';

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
      comments: true, // Include comments when returning the created idea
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
    author: {
      isDisabled: false,
    },
    ReportedIdeas: {
      every: {
        status: {
          not: 'APPROVED',
        },
      },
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
    where.author ?
      (where.author.departmentId = query.departmentId)
    : (where.author = {
        departmentId: query.departmentId,
      });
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
      comments: true, // Keep the comments intact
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

export const getDownloadableIdeasZip = async () => {
  // get the lastest academic year
  const latestAcademicYear = await prisma.academicYear.findFirst({
    orderBy: {
      finalDate: 'desc',
    },
  });
  if (!latestAcademicYear) throw new AppError('No academic year found', 404);

  const { startDate, finalDate } = latestAcademicYear;

  if (new Date() < finalDate) {
    throw new AppError(
      'You cannot download ideas before the final closure date',
      403,
    );
  }

  const logger = pinoLogger.child({ context: 'getDownloadableIdeas' });
  const ideas = await prisma.idea.findMany({
    include: {
      author: {
        select: {
          email: true,
        },
      },
    },
    where: {
      createdTime: {
        gte: startDate,
        lte: finalDate,
      },
    },
  });

  const zip = new JSZip();
  const csvStream = format({ headers: true });
  const csvData: string[] = [];

  // Write CSV data to a string array
  csvStream.on('data', (chunk) => csvData.push(chunk.toString()));
  ideas.forEach((idea) => {
    csvStream.write({
      id: idea.id,
      title: idea.title,
      description: idea.description,
      authorEmail: idea.author.email,
      createdAt: idea.createdTime.toISOString(),
    });
  });
  csvStream.end();

  zip.file('ideas.csv', csvData.join(''));

  for (const idea of ideas) {
    if (idea.attachedFile) {
      const path = new URL(idea.attachedFile).pathname.split('/').pop()!;
      const ext = path.split('.').pop();
      try {
        const { data, error } = await supabase.storage
          .from('idea-docs')
          .download(path);
        if (error) {
          logger.error('Error downloading file from supabase', { error, path });
          continue;
        }
        zip.file(`${idea.title}-attachment.${ext}`, await data.arrayBuffer());
      } catch (err) {
        logger.error('Unexpected error downloading attachment', { err, path });
      }
    }
  }

  return zip.generateAsync({ type: 'nodebuffer' });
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
      avatarUrl: 'https://i.ibb.co/sJj0VK9H/7309681.jpg',
      categories: idea.categories,
      shortDescription: idea.description.slice(0, 100),
      viewUrl: `https://bond-ewsd7.netlify.app/idea-details/${idea.id}`,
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

function assertQaManager(user: {
  role: Role;
}): user is { role: typeof ROLES.QA_MANAGER } {
  if (user.role !== ROLES.QA_MANAGER) {
    throw new AppError('Forbidden', 403);
  }
  return true;
}
