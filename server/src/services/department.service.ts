import { DepartmentWithSameNameError } from '../errors/department.errors';
import prisma from '../prisma';
import { CreateDepartmentSchema } from '../schemas/department.schemas';

export const createDepartment = async (data: CreateDepartmentSchema) => {
  const departmentWithSameName = await prisma.department.findFirst({
    where: {
      name: data.name,
    },
  });
  if (departmentWithSameName) {
    throw new DepartmentWithSameNameError(data.name);
  }
  const department = await prisma.department.create({
    data: {
      name: data.name,
    },
  });
  return department;
};
