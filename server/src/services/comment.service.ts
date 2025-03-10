import { Prisma } from '@prisma/client';
import { IdeaNotFoundError } from '../errors/idea.errors';
import prisma from '../prisma';
import {
  CreateCommentSchema,
  GetCommentsSchema,
} from '../schemas/comment.schemas';
import { pinoLogger } from '../utils/logger';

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
      author: true,
    },
  });
  logger.info({ comment }, 'Comment created');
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
    include: {
      author: true,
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

function mapComment(
  comment: Prisma.CommentGetPayload<{
    include: {
      author: true;
    };
  }>,
) {
  return {
    ...comment,
    author: comment.isAnonymous ? null : comment.author,
  };
}
