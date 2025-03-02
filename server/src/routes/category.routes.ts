import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createCategorySchema,
  getCategoriesSchema,
  updateCategorySchema,
} from '../schemas/category.schemas';
import { authorize } from '../middlewares/authorize.middleware';
import {
  createCategoryHandler,
  getCategoriesHandler,
  deleteCategoryHandler,
  updateCategoryHandler,
} from '../handlers/category.handlers';

const categoryRoutes = Router();

categoryRoutes.post(
  '/',
  authenticate,
  authorize('category:create'),
  validate('body', createCategorySchema),
  createCategoryHandler,
);

categoryRoutes.get(
  '/',
  authenticate,
  authorize('category:read'),
  validate('query', getCategoriesSchema),
  getCategoriesHandler,
);

categoryRoutes.delete(
  '/:id',
  authenticate,
  authorize('category:delete'),
  deleteCategoryHandler,
);

categoryRoutes.put(
  '/:id',
  authenticate,
  authorize('category:update'),
  validate('body', updateCategorySchema),
  updateCategoryHandler,
);

export default categoryRoutes; 