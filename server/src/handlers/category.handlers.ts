import {
  CreateCategorySchema,
  GetCategoriesSchema,
  UpdateCategorySchema,
} from '../schemas/category.schemas';
import {
  createCategory,
  getCategories,
  deleteCategory,
  updateCategory,
} from '../services/category.service';
import { handler } from '../utils/handler.utils';

export const createCategoryHandler = handler(async (req, res) => {
  const result = await createCategory(req.body as CreateCategorySchema);
  res.status(201).json({
    success: true,
    result,
  });
});

export const getCategoriesHandler = handler(async (req, res) => {
  const result = await getCategories(req.query as GetCategoriesSchema);
  res.json({
    success: true,
    result,
  });
});

export const deleteCategoryHandler = handler(async (req, res) => {
  const { id } = req.params;
  const result = await deleteCategory(Number(id));
  res.json({
    success: true,
    result,
  });
});

export const updateCategoryHandler = handler(async (req, res) => {
  const { id } = req.params;
  const result = await updateCategory(
    Number(id),
    req.body as UpdateCategorySchema,
  );
  res.json({
    success: true,
    result,
  });
}); 