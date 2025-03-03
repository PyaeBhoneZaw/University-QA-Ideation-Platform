import { TermsAndConditionsNotFoundError } from '../errors/terms-and-conditions.errors';
import prisma from '../prisma';
import { TermsAndConditionsSchema } from '../schemas/terms-and-conditions.schemas';

export const getTermsAndConditions = async () => {
  const termsAndConditions = await prisma.termsAndConditions.findFirst({
    orderBy: {
      updatedAt: 'desc',
    },
    include: {
      createdByUser: {
        select: {
          id: true,
          fullname: true,
          email: true,
        },
      },
      updatedByUser: {
        select: {
          id: true,
          fullname: true,
          email: true,
        },
      },
    },
  });

  return termsAndConditions;
};

export const createOrUpdateTermsAndConditions = async (
  data: TermsAndConditionsSchema,
  userId: number,
) => {
  const currentTerms = await prisma.termsAndConditions.findFirst({
    orderBy: {
      updatedAt: 'desc',
    },
  });

  if (!currentTerms) {
    // Create the first terms and conditions
    const termsAndConditions = await prisma.termsAndConditions.create({
      data: {
        content: data.content,
        createdAt: new Date(),
        updatedAt: new Date(),
        createdByUserId: userId,
        updatedByUserId: userId,
      },
      include: {
        createdByUser: {
          select: {
            id: true,
            fullname: true,
            email: true,
          },
        },
        updatedByUser: {
          select: {
            id: true,
            fullname: true,
            email: true,
          },
        },
      },
    });
    return termsAndConditions;
  }

  // Update existing terms and conditions
  const updatedTermsAndConditions = await prisma.termsAndConditions.update({
    where: {
      id: currentTerms.id,
    },
    data: {
      content: data.content,
      updatedAt: new Date(),
      updatedByUserId: userId,
    },
    include: {
      createdByUser: {
        select: {
          id: true,
          fullname: true,
          email: true,
        },
      },
      updatedByUser: {
        select: {
          id: true,
          fullname: true,
          email: true,
        },
      },
    },
  });

  return updatedTermsAndConditions;
};
