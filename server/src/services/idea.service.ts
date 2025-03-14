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
  if (idea.author.departmentId) {
    await sendCreatedEmail({
      author: idea.author,
      idea,
      departmentId: idea.author.departmentId,
    });
  }
  return idea;
};

export const getIdeas = async (query: GetIdeasSchema) => {
  const ideasPromise = prisma.idea.findMany({
    take: query.limit,
    skip: query.offset,
    orderBy: {
      createdTime: 'desc',
    },
    ...ideaValidator,
  });

  const countPromise = prisma.idea.count();
  const [ideasWithVotes, count] = await Promise.all([
    ideasPromise,
    countPromise,
  ]);

  const ideas = ideasWithVotes.map(mapIdea);

  return {
    ideas,
    totalCount: count,
    nextPage: query.offset + query.limit < count ? query.page + 1 : null,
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
      categories: {
        deleteMany: {},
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
  return updatedIdea;
};

export const getIdeaById = async (id: number) => {
  const idea = await prisma.idea.findUnique({
    where: { id },
    ...ideaValidator,
  });
  if (!idea) {
    throw new IdeaNotFoundError(id);
  }
  return mapIdea(idea);
};

type SendCreatedEmailArg = {
  author: {
    id: number;
    fullname: string;
  };
  idea: {
    id: number;
    title: string;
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

    logger.info(`Sending email to QA Coordinator ${qaCoordinator.email}`);
    await emailService.sendEmail({
      subject: `New Idea Created by ${author.fullname}`,
      to: qaCoordinator.email,
      html: `
    <html>
      <body>
        <p>Dear QA Coordinator,</p>
        <p>${author.fullname} has created a new idea with the title "${idea.title}".</p>
        <p>Please review the idea and take necessary actions.</p>
        <p>Thank you!</p>
      </body>
    </html>
    `,
    });
  } catch (error) {
    logger.error(
      error,
      'There was an error while sending email to QA Coordinator',
    );
  }
}

function mapIdea(payload: DbIdea) {
  const upvotes = payload.votes.filter((vote) => vote.type === 'UP').length;
  const downvotes = payload.votes.filter((vote) => vote.type === 'DOWN').length;

  const { votes, _count: _, ...ideaWithoutVotes } = payload;
  return {
    ...ideaWithoutVotes,
    upCount: upvotes,
    downCount: downvotes,
    commentCount: payload._count.comments,
  };
}
