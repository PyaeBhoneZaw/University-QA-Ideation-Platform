import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import { validate } from '../middlewares/validate.middleware';
import { checkRole } from '../middlewares/role.middleware';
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

const categoryRoutes = Router();

// All users can view categories
categoryRoutes.get(
  '/',
  authenticate,
  validate('query', getCategoriesSchema),
  getCategoriesHandler,
);

// Only QA_Manager can create, update, delete categories
categoryRoutes.post(
  '/',
  authenticate,
  checkRole(['QA_Manager']),
  validate('body', createCategorySchema),
  createCategoryHandler,
);

categoryRoutes.put(
  '/:id',
  authenticate,
  checkRole(['QA_Manager']),
  validate('body', updateCategorySchema),
  updateCategoryHandler,
);

categoryRoutes.delete(
  '/:id',
  authenticate,
  checkRole(['QA_Manager']),
  deleteCategoryHandler,
);

export default categoryRoutes; 