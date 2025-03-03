import { IdeaNotFoundError } from '../errors/idea.errors';
import prisma from '../prisma';
import {
  CreateIdeaSchema,
  GetIdeasSchema,
  UpdateIdeaSchema,
} from '../schemas/idea.schemas';

export const createIdea = async (data: CreateIdeaSchema, authorId: number) => {
  const idea = await prisma.idea.create({
    data: {
      title: data.title,
      description: data.description,
      isAnonymous: data.isAnonymous,
      authorId: authorId,
      attachedFile: data.attachedFile,
      categories: {
        create: data.categoryIds.map(categoryId => ({
          category: {
            connect: { id: categoryId }
          }
        }))
      }
    },
    include: {
      categories: {
        include: {
          category: true
        }
      }
    },
  });
  return idea;
};

export const getIdeas = async (query: GetIdeasSchema) => {
  const ideasPromise = prisma.idea.findMany({
    take: query.limit,
    skip: query.offset,
    orderBy: {
      createdTime: 'desc',
    },
    include: {
      categories: {
        include: {
          category: true
        }
      }
    },
  });
  const countPromise = prisma.idea.count();
  const [ideas, count] = await Promise.all([ideasPromise, countPromise]);
  return {
    ideas,
    totalCount: count,
    nextPage: query.offset + query.limit < count ? query.page + 1 : null,
  };
};

export const deleteIdea = async (id: number) => {
  const idea = await prisma.idea.findUnique({
    where: { id },
  });
  if (!idea) {
    throw new IdeaNotFoundError(id);
  }
  await prisma.idea.delete({
    where: { id },
  });
  return idea;
};

export const updateIdea = async (
  id: number,
  data: UpdateIdeaSchema,
) => {
  const idea = await prisma.idea.findUnique({
    where: { id },
  });
  if (!idea) {
    throw new IdeaNotFoundError(id);
  }
  
  const updatedIdea = await prisma.idea.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description,
      isAnonymous: data.isAnonymous,
      attachedFile: data.attachedFile,
      categories: {
        deleteMany: {},  // Remove all existing category connections
        create: data.categoryIds.map(categoryId => ({
          category: {
            connect: { id: categoryId }
          }
        }))
      }
    },
    include: {
      categories: {
        include: {
          category: true
        }
      }
    },
  });
  return updatedIdea;
};

export const getIdeaById = async (id: number) => {
  const idea = await prisma.idea.findUnique({
    where: { id },
  });
  if (!idea) {
    throw new IdeaNotFoundError(id);
  }
  return idea;
}; 