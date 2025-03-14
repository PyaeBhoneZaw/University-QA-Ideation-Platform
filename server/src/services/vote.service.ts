import { IdeaNotFoundError } from '../errors/idea.errors';
import prisma from '../prisma';

export const thumbsUp = async ({
  userId,
  ideaId,
}: {
  userId: number;
  ideaId: number;
}) => {
  return prisma.$transaction(async (tx) => {
    const idea = await tx.idea.findUnique({
      where: { id: ideaId },
    });
    if (!idea) {
      throw new IdeaNotFoundError(ideaId);
    }

    let vote = await tx.vote.findFirst({
      where: {
        ideaId,
        userId,
      },
    });
    if (!vote) {
      vote = await tx.vote.create({
        data: {
          ideaId,
          userId,
          type: 'UP',
        },
      });
    } else {
      if (vote.type === 'UP') {
        await tx.vote.delete({
          where: {
            id: vote.id,
          },
        });
        vote = null;
      } else {
        vote = await tx.vote.update({
          where: {
            id: vote.id,
          },
          data: {
            type: 'UP',
          },
        });
      }
    }

    return vote;
  });
};

export const thumbsDown = async ({
  userId,
  ideaId,
}: {
  userId: number;
  ideaId: number;
}) => {
  return prisma.$transaction(async (tx) => {
    const idea = await tx.idea.findUnique({
      where: { id: ideaId },
    });
    if (!idea) {
      throw new IdeaNotFoundError(ideaId);
    }

    let vote = await tx.vote.findFirst({
      where: {
        ideaId,
        userId,
      },
    });
    if (!vote) {
      vote = await tx.vote.create({
        data: {
          ideaId,
          userId,
          type: 'DOWN',
        },
      });
    } else {
      if (vote.type === 'DOWN') {
        await tx.vote.delete({
          where: {
            id: vote.id,
          },
        });
        vote = null;
      } else {
        vote = await tx.vote.update({
          where: {
            id: vote.id,
          },
          data: {
            type: 'DOWN',
          },
        });
      }
    }

    return vote;
  });
};

export const getVotesByIdeaId = async (ideaId: number) => {
  return prisma.vote.findMany({
    where: {
      ideaId,
    },
    include: {
      user: {
        select: {
          id: true,
          fullname: true,
          email: true,
        },
      },
    },
  });
};

export const getVoteCountByIdeaId = async (ideaId: number) => {
  const thumbsUpsCountPromise = prisma.vote.count({
    where: {
      ideaId,
      type: 'UP',
    },
  });
  const thumbsDownsCountPromise = prisma.vote.count({
    where: {
      ideaId,
      type: 'DOWN',
    },
  });
  const [thumbsUpsCount, thumbsDownsCount] = await Promise.all([
    thumbsUpsCountPromise,
    thumbsDownsCountPromise,
  ]);
  return {
    upCount: thumbsUpsCount,
    downCount: thumbsDownsCount,
  };
};
