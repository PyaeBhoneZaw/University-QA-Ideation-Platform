import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import { validate } from '../middlewares/validate.middleware';
import { getDepartmentsSchema } from '../schemas/department.schemas';
import { authorize } from '../middlewares/authorize.middleware';
import { getDepartmentsHandler } from '../handlers/department.handlers';

const departmentRoutes = Router();

departmentRoutes.get(
  '/',
  authenticate,
  authorize('department:read'),
  validate('query', getDepartmentsSchema),
  getDepartmentsHandler,
);

export default departmentRoutes;
