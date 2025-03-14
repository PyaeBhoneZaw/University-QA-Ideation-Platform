import prisma from '../prisma';
import { CreateAcademicYearSchema, UpdateAcademicYearSchema } from '../schemas/academic-year.schema';

// Create a new academic year
export const createAcademicYear = async (data: CreateAcademicYearSchema) => {
  return prisma.academicYear.create({
    data: {
      academicYear: data.academicYear,
      startDate: data.startDate,
      closureDate: data.closureDate,
      finalDate: data.finalDate,
    },
  });
};

// Get all academic years
export const getAcademicYears = async () => {
  return prisma.academicYear.findMany();
};

// Get an academic year by ID
export const getAcademicYearById = async (id: number) => {
  return prisma.academicYear.findUnique({
    where: { id },
  });
};

// Update the closure date of an academic year
export const updateAcademicYearClosureDate = async (
  id: number,
  data: UpdateAcademicYearSchema,
) => {
  return prisma.academicYear.update({
    where: { id },
    data: {
      closureDate: data.closureDate,
    },
  });
};