import { Prisma } from '@prisma/client';
import { IdeaNotFoundError } from '../errors/idea.errors';
import prisma from '../prisma';
import {
  CreateCommentSchema,
  EditCommentSchema,
  GetCommentsSchema,
} from '../schemas/comment.schemas';
import { pinoLogger } from '../utils/logger';
import { CommentNotFoundError } from '../errors/comment.errors';
import { EmailOptions, emailService } from './email.service';
import * as exphbs from 'express-handlebars';
import path from 'path';
import fs from 'fs';

const logger = pinoLogger.child({ context: 'comment-service' });

export const createComment = async (
  data: CreateCommentSchema,
  userId: number,
) => {
  const ideaExists = await prisma.idea.findFirst({
    where: {
      id: data.ideaId,
    },
  });
  if (!ideaExists) {
    throw new IdeaNotFoundError(data.ideaId);
  }

  const comment = await prisma.comment.create({
    data: {
      content: data.content,
      ideaId: data.ideaId,
      authorId: userId,
      isAnonymous: data.anonymous,
    },
    include: {
      idea: true,
      author: {
        omit: {
          password: true,
        },
      },
    },
  });
  logger.info({ comment }, 'Comment created');
  sendEmailToIdeaAuthorWhenCommented({ commentId: comment.id });
  return mapComment(comment);
};

export const getComments = async (query: GetCommentsSchema) => {
  const where: Prisma.CommentWhereInput = {};
  if (query.ideaId) {
    where.ideaId = query.ideaId;
  }
  const commentsPromise = prisma.comment.findMany({
    take: query.limit,
    skip: query.offset,
    where,
    orderBy: {
      [query.sort]: query.order,
    },
    include: {
      author: {
        omit: {
          password: true,
        },
      },
    },
  });
  const countPromise = prisma.comment.count({ where });
  const [comments, totalCount] = await Promise.all([
    commentsPromise,
    countPromise,
  ]);
  return {
    comments: comments.map(mapComment),
    totalCount,
    nextPage: query.offset + query.limit > totalCount ? null : query.page + 1,
  };
};

export const getCommentById = async (id: number) => {
  const result = await prisma.comment.findUnique({
    where: {
      id,
    },
    include: {
      author: true,
    },
  });
  return result ? mapComment(result) : null;
};

export const editComment = async (id: number, data: EditCommentSchema) => {
  const comment = await prisma.comment.findUnique({
    where: {
      id,
    },
  });
  if (!comment) {
    throw new CommentNotFoundError(id);
  }
  const updatedComment = await prisma.comment.update({
    where: {
      id,
    },
    data: {
      content: data.content,
      isAnonymous: data.anonymous,
    },
    include: {
      author: {
        omit: {
          password: true,
        },
      },
    },
  });
  logger.info({ comment: updatedComment }, 'Comment updated');
  return mapComment(updatedComment);
};

export const deleteComment = async (id: number) => {
  const comment = await prisma.comment.findUnique({
    where: {
      id,
    },
  });
  if (!comment) {
    throw new CommentNotFoundError(id);
  }
  await prisma.comment.delete({
    where: {
      id,
    },
  });
  logger.info({ commentId: id }, 'Comment deleted');
  return { id };
};

function mapComment(
  comment: Prisma.CommentGetPayload<{
    include: {
      author: {
        omit: {
          password: true;
        };
      };
    };
  }>,
) {
  return {
    ...comment,
    author: comment.isAnonymous ? null : comment.author,
  };
}

type SendEmailToIdeaAuthorWhenCommentedArg = {
  commentId: number;
};

async function sendEmailToIdeaAuthorWhenCommented({
  commentId,
}: SendEmailToIdeaAuthorWhenCommentedArg) {
  const logger = pinoLogger.child({
    context: 'send-email-to-idea-author-when-commented',
  });
  try {
    const comment = await prisma.comment.findUnique({
      where: {
        id: commentId,
      },
      include: {
        idea: {
          include: {
            author: {
              select: {
                fullname: true,
                email: true,
              },
            },
            categories: {
              select: {
                category: true,
              },
            },
          },
        },
        author: {
          select: {
            id: true,
            email: true,
            fullname: true,
          },
        },
      },
    });
    if (comment) {
      const templatePath = path.join(
        __dirname,
        '../../templates',
        'new-comment-email.hbs',
      );

      const templateContent = fs.readFileSync(templatePath, 'utf8');
      const hbs = exphbs.create();
      const template = hbs.handlebars.compile(templateContent, {
        strict: true,
      });

      const output = template({
        userName: comment.idea.author.fullname,
        avatarUrl: '',
        ideaTitle: comment.idea.title,
        categories: comment.idea.categories.map(
          (category) => category.category.name,
        ),
        shortDescription: comment.content,
        viewUrl: 'https://bond-ewsd7.netlify.app',
      });

      const emailOptions: EmailOptions = {
        to: comment.idea.author.email,
        subject: 'New comment on your idea',
        from: 'no-reply@ewsd.com',
        html: output,
      };
      await emailService.sendEmail(emailOptions);
    }
  } catch (error) {
    console.log(error);
    logger.error({ error }, 'Failed to send email to idea author');
  }
}
