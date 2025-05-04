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
import prisma from '../prisma';
import dayjs from 'dayjs';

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

academicYearRoutes.post('/end', async (req, res) => {
  const activeAcademicYear = await prisma.academicYear.findFirst({
    where: {
      isActive: true,
    },
  });

  if (!activeAcademicYear) {
    res.status(404).json({
      success: false,
      result: null,
      message: 'No active academic year found',
    });
    return;
  }

  const currentDate = new Date();
  const endingClosureDate = dayjs(currentDate).subtract(2, 'second').toDate();
  const endingFinalDate = dayjs(currentDate).subtract(1, 'second').toDate();

  const updated = await prisma.academicYear.update({
    where: {
      id: activeAcademicYear.id,
    },
    data: {
      isActive: false,
      closureDate: endingClosureDate,
      finalDate: endingFinalDate,
    },
  });
  res.status(200).json({
    success: true,
    result: updated,
    message: 'Academic year ended successfully',
  });
});

export default academicYearRoutes;
