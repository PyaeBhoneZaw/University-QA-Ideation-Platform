import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createCategorySchema,
  getCategoriesSchema,
  updateCategorySchema,
} from '../schemas/category.schemas';
import {
  createCategoryHandler,
  getCategoriesHandler,
  deleteCategoryHandler,
  updateCategoryHandler,
} from '../handlers/category.handlers';
import { authorize } from '../middlewares/authorize.middleware';

const categoryRoutes = Router();

// All users can view categories
categoryRoutes.get(
  '/',
  authenticate,
  authorize('category:read'),
  validate('query', getCategoriesSchema),
  getCategoriesHandler,
);

// Only QA_Manager can create, update, delete categories
categoryRoutes.post(
  '/',
  authenticate,
  authorize('category:create'),
  validate('body', createCategorySchema),
  createCategoryHandler,
);

categoryRoutes.put(
  '/:id',
  authenticate,
  authorize('category:update'),
  validate('body', updateCategorySchema),
  updateCategoryHandler,
);

categoryRoutes.delete(
  '/:id',
  authenticate,
  authorize('category:delete'),
  deleteCategoryHandler,
);

export default categoryRoutes;
