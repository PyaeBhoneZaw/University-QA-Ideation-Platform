import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createDepartmentSchema,
  getDepartmentsSchema,
  updateDepartmentSchema,
} from '../schemas/department.schemas';
import { authorize } from '../middlewares/authorize.middleware';
import {
  getDepartmentsHandler,
  deleteDepartmentHandler,
  updateDepartmentHandler,
  getDepartmentByIdHandler,
  createDepartmentHandler,
} from '../handlers/department.handlers';

const departmentRoutes = Router();

departmentRoutes.get(
  '/',
  authenticate,
  authorize('department:read'),
  validate('query', getDepartmentsSchema),
  getDepartmentsHandler,
);

departmentRoutes.post(
  '/',
  authenticate,
  authorize('department:create'),
  validate('body', createDepartmentSchema),
  createDepartmentHandler,
);

departmentRoutes.get(
  '/:id',
  authenticate,
  authorize('department:read'),
  getDepartmentByIdHandler,
);

departmentRoutes.delete(
  '/:id',
  authenticate,
  authorize('department:delete'),
  deleteDepartmentHandler,
);

departmentRoutes.put(
  '/:id',
  authenticate,
  authorize('department:update'),
  validate('body', updateDepartmentSchema),
  updateDepartmentHandler,
);

export default departmentRoutes;
