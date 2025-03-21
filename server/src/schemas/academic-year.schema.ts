import { z } from 'zod';

// Schema for creating an academic year
export const createAcademicYearSchema = z.object({
  academicYear: z.string().min(1, 'Academic year is required'),
  startDate: z.coerce.date(),
  closureDate: z.coerce.date(),
  finalDate: z.coerce.date(),
});

// Schema for updating the closure date
export const updateAcademicYearSchema = z.object({
  academicYear: z.string().min(1, 'Academic year is required').optional(),
  startDate: z.coerce.date().optional(),
  closureDate: z.coerce.date().optional(),
  finalDate: z.coerce.date().optional(),
});

// Schema for validating academic year ID
export const getAcademicYearByIdSchema = z.object({
  id: z.string().regex(/^\d+$/, 'Invalid ID format'),
});

export type CreateAcademicYearSchema = z.infer<typeof createAcademicYearSchema>;
export type UpdateAcademicYearSchema = z.infer<typeof updateAcademicYearSchema>;
