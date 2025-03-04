import { IdeaNotFoundError } from '../errors/idea.errors';
import prisma from '../prisma';
import {
  CreateIdeaSchema,
  GetIdeasSchema,
  UpdateIdeaSchema,
} from '../schemas/idea.schemas';
import { AppError } from '../utils/errors.utils';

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
      author: {
        select: {
          id: true,
          email: true,
          fullname: true,
          role: true,
          phone: true,
          departmentId: true
        }
      },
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
      author: {
        select: {
          id: true,
          email: true,
          fullname: true,
          role: true,
          phone: true,
          departmentId: true
        }
      },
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

export const deleteIdea = async (id: number, currentUserId: number) => {
  const idea = await prisma.idea.findUnique({
    where: { id },
    include: { author: true }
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
  currentUserId: number
) => {
  const idea = await prisma.idea.findUnique({
    where: { id },
    include: { author: true }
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
        create: data.categoryIds.map(categoryId => ({
          category: {
            connect: { id: categoryId }
          }
        }))
      }
    },
    include: {
      author: {
        select: {
          id: true,
          email: true,
          fullname: true,
          role: true,
          phone: true,
          departmentId: true
        }
      },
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
    include: {
      author: {
        select: {
          id: true,
          email: true,
          fullname: true,
          role: true,
          phone: true,
          departmentId: true
        }
      },
      categories: {
        include: {
          category: true
        }
      }
    },
  });
  if (!idea) {
    throw new IdeaNotFoundError(id);
  }
  return idea;
}; 