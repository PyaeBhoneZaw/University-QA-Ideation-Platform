import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authorize } from '../middlewares/authorize.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createAcademicYearHandler,
  getAcademicYearsHandler,
  getAcademicYearByIdHandler,
  updateAcademicYearHandler,
} from '../handlers/academic-year.handlers';
import {
  createAcademicYearSchema,
  updateAcademicYearSchema,
  getAcademicYearByIdSchema,
} from '../schemas/academic-year.schema';

const academicYearRoutes = Router();

// Create academic year (Admin only)
academicYearRoutes.post(
  '/',
  authenticate,
  authorize('academicYear:create'),
  validate('body', createAcademicYearSchema),
  createAcademicYearHandler,
);

// Get all academic years (Authenticated users)
academicYearRoutes.get(
  '/',
  authenticate,
  authorize('academicYear:read'),
  getAcademicYearsHandler,
);

// Get an academic year by ID (Authenticated users)
academicYearRoutes.get(
  '/:id',
  authenticate,
  authorize('academicYear:read'),
  validate('params', getAcademicYearByIdSchema),
  getAcademicYearByIdHandler,
);

// Update closure date (Admin only)
academicYearRoutes.put(
  '/:id',
  authenticate,
  authorize('academicYear:update'),
  validate('params', getAcademicYearByIdSchema),
  validate('body', updateAcademicYearSchema),
  updateAcademicYearHandler,
);
//Edit Final Date

//Edit Start Date if the Academic is not an active one 
// -(check active by comparing current date with start date and end date)

export default academicYearRoutes;
