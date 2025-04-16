import { Prisma } from '@prisma/client';
import prisma from '../prisma';
import {
  ReportIdeaSchema,
  UpdateReportedIdeaStatusSchema,
} from '../schemas/reported-ideas.schemas';
import { AppError } from '../utils/errors.utils';

export const reportIdea = async (data: ReportIdeaSchema, userId: number) => {
  const { ideaId, reason } = data;

  const idea = await prisma.idea.findUnique({ where: { id: ideaId } });
  if (!idea) {
    throw new AppError('Idea not found', 404);
  }

  const reportedIdea = await prisma.reportedIdeas.findFirst({
    where: {
      ideaId,
      reportedByUserId: userId,
    },
  });
  if (reportedIdea) {
    throw new AppError('You have already reported this idea', 400);
  }

  return await prisma.reportedIdeas.create({
    data: {
      ideaId,
      reportedByUserId: userId,
      reason,
    },
  });
};

export const getReportedIdeas = async () => {
  return await prisma.reportedIdeas.findMany({
    include: {
      idea: {
        select: {
          id: true,
          title: true,
          description: true,
        },
      },
      reportedByUser: {
        select: {
          id: true,
          fullname: true,
          email: true,
        },
      },
    },
  });
};

export const getReportedIdeaById = async (id: number) => {
  return await prisma.reportedIdeas.findUnique({
    where: { id },
    include: {
      idea: {
        select: {
          id: true,
          title: true,
          description: true,
        },
      },
      reportedByUser: {
        select: {
          id: true,
          fullname: true,
          email: true,
        },
      },
    },
  });
};

export const updateReportedIdeaStatus = async (
  id: number,
  data: UpdateReportedIdeaStatusSchema,
) => {
  const { status } = data;

  const reportedIdea = await prisma.reportedIdeas.findUnique({
    where: { id },
  });
  if (!reportedIdea) {
    throw new AppError('Reported idea not found', 404);
  }

  if (reportedIdea.status === 'APPROVED') {
    throw new AppError('Reported idea already approved', 400);
  }

  if (reportedIdea.status === 'REJECTED') {
    throw new AppError('Reported idea already rejected', 400);
  }

  if (reportedIdea.status === status) {
    throw new AppError(
      'Reported idea status is already set to this value',
      400,
    );
  }

  let where: Prisma.ReportedIdeasWhereInput = { id };
  if (status === 'APPROVED') {
    where = {
      idea: {
        id: reportedIdea.ideaId,
      },
    };
  }

  return await prisma.reportedIdeas.updateMany({
    where,
    data: { status },
  });
};
