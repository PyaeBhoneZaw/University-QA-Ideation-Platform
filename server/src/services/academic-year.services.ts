import prisma from '../prisma';
import {
  CreateAcademicYearSchema,
  UpdateAcademicYearSchema,
} from '../schemas/academic-year.schema';
import { AppError } from '../utils/errors.utils';

// Create a new academic year
export const createAcademicYear = async (data: CreateAcademicYearSchema) => {
  const currentDate = new Date();

  // Check if there's an active academic year
  const activeAcademicYear = await prisma.academicYear.findFirst({
    where: {
      isActive: true, // Check if any academic year is already active
    },
  });

  if (activeAcademicYear) {
    throw new AppError(
      'An active academic year already exists. Cannot create a new one until it ends.',
      400,
    );
  }

  // Ensure closureDate is at least 1 day after startDate
  const startDate = new Date(data.startDate);
  const closureDate = new Date(data.closureDate);
  const finalDate = new Date(data.finalDate);

  if (closureDate <= startDate) {
    throw new AppError(
      'Closure date must be at least 1 day after the start date',
      400,
    );
  }

  // Ensure finalDate is at least 1 day after closureDate
  if (finalDate <= closureDate) {
    throw new AppError(
      'Final date must be at least 1 day after the closure date',
      400,
    );
  }

  // Determine if the new academic year is active
  const isActive = currentDate >= startDate && currentDate <= finalDate;

  // If creating a new active year, ensure no others are active
  if (isActive) {
    await prisma.academicYear.updateMany({
      where: { isActive: true },
      data: { isActive: false },
    });
  }

  return prisma.academicYear.create({
    data: {
      academicYear: data.academicYear,
      startDate: data.startDate,
      closureDate: data.closureDate,
      finalDate: data.finalDate,
      isActive, // Set isActive based on the current date
    },
  });
};

// Update getAcademicYears to ensure statuses are current
export const getAcademicYears = async () => {
  await updateAllAcademicYearStatuses(); // Refresh statuses first
  return prisma.academicYear.findMany({
    orderBy: { startDate: 'desc' },
  });
};

// Update getAcademicYearById
export const getAcademicYearById = async (id: number) => {
  await updateAllAcademicYearStatuses(); // Refresh statuses first
  return prisma.academicYear.findUnique({
    where: { id },
  });
};

// Update the closure date of an academic year
export const updateAcademicYear = async (
  id: number,
  data: UpdateAcademicYearSchema,
) => {
  const academicYear = await prisma.academicYear.findUnique({ where: { id } });

  if (!academicYear) {
    throw new AppError('Academic year not found', 404);
  }

  const currentDate = new Date();

  // Check if the academic year is active
  const isActive =
    currentDate >= academicYear.startDate &&
    currentDate <= academicYear.finalDate;

  // If active, prevent updating startDate
  if (isActive && data.startDate) {
    throw new AppError(
      'Cannot update startDate for an active academic year',
      400,
    );
  }

  // Check if the new academicYear value already exists (excluding the current record)
  if (data.academicYear) {
    const existingAcademicYear = await prisma.academicYear.findFirst({
      where: {
        academicYear: data.academicYear,
        id: { not: id }, // Exclude the current record
      },
    });

    if (existingAcademicYear) {
      throw new AppError('Academic year already exists', 400);
    }
  }

  // Ensure closureDate is at least 1 day after startDate
  const startDate =
    data.startDate ?
      new Date(data.startDate)
    : new Date(academicYear.startDate);
  const closureDate =
    data.closureDate ?
      new Date(data.closureDate)
    : new Date(academicYear.closureDate);
  const finalDate =
    data.finalDate ?
      new Date(data.finalDate)
    : new Date(academicYear.finalDate);

  if (closureDate <= startDate) {
    throw new AppError(
      'Closure date must be at least 1 day after the start date',
      400,
    );
  }

  // Ensure finalDate is at least 1 day after closureDate
  if (finalDate <= closureDate) {
    throw new AppError(
      'Final date must be at least 1 day after the closure date',
      400,
    );
  }

  // Recalculate isActive based on the updated dates
  const updatedIsActive = currentDate >= startDate && currentDate <= finalDate;

  try {
    const updatedAcademicYear = await prisma.academicYear.update({
      where: { id },
      data: {
        ...data,
        isActive: updatedIsActive, // Update isActive based on the new dates
      },
    });
    return updatedAcademicYear;
  } catch (error) {
    console.error('Error updating academic year:', error);
    throw new AppError('Failed to update academic year', 500);
  }
};

async function updateAllAcademicYearStatuses() {
  const currentDate = new Date();
  const academicYears = await prisma.academicYear.findMany();

  await Promise.all(
    academicYears.map(async (year) => {
      const isActive =
        currentDate >= year.startDate && currentDate <= year.finalDate;
      // Only update if status has changed
      if (isActive !== year.isActive) {
        await prisma.academicYear.update({
          where: { id: year.id },
          data: { isActive },
        });
      }
    }),
  );
}
