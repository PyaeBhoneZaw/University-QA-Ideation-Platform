import {
    CategoryNotFoundError,
    CategoryWithSameNameError,
  } from '../errors/category.errors';
  import prisma from '../prisma';
  import {
    CreateCategorySchema,
    GetCategoriesSchema,
  } from '../schemas/category.schemas';
  import { AppError } from '../utils/errors.utils';
  
  export const createCategory = async (data: CreateCategorySchema) => {
    const categoryWithSameName = await prisma.category.findFirst({
      where: {
        name: data.name,
        isDeleted: false,
      },
    });
    if (categoryWithSameName) {
      throw new CategoryWithSameNameError(data.name);
    }
    const category = await prisma.category.create({
      data: {
        name: data.name,
      },
    });
    return category;
  };
  
  export const getCategories = async (query: GetCategoriesSchema) => {
    const categoriesPromise = prisma.category.findMany({
      where: {
        isDeleted: false,
      },
      take: query.limit,
      skip: query.offset,
    });
    const countPromise = prisma.category.count({
      where: {
        isDeleted: false,
      },
    });
    const [categories, count] = await Promise.all([categoriesPromise, countPromise]);
    return {
      categories,
      totalCount: count,
      nextPage: query.offset + query.limit < count ? query.page + 1 : null,
    };
  };
  
  export const deleteCategory = async (id: number) => {
    const category = await prisma.category.findFirst({
      where: { 
        id,
        isDeleted: false 
      },
      include: {
        ideas: true // Include related ideas
      }
    });

    if (!category) {
      throw new CategoryNotFoundError(id);
    }

    // Check if category is used in any ideas
    if (category.ideas.length > 0) {
      throw new AppError('Cannot delete category that is being used in ideas', 400);
    }

    const updatedCategory = await prisma.category.update({
      where: { id },
      data: { 
        isDeleted: true 
      },
    });
    return updatedCategory;
  };
  
  export const updateCategory = async (
    id: number,
    data: CreateCategorySchema,
  ) => {
    const category = await prisma.category.findFirst({
      where: { 
        id,
        isDeleted: false 
      },
    });
    if (!category) {
      throw new CategoryNotFoundError(id);
    }
    const updatedCategory = await prisma.category.update({
      where: { id },
      data: {
        name: data.name,
      },
    });
    return updatedCategory;
  };