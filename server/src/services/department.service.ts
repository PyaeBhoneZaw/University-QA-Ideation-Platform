import { DepartmentWithSameNameError } from '../errors/department.errors';
import prisma from '../prisma';
import {
  CreateDepartmentSchema,
  GetDepartmentsSchema,
} from '../schemas/department.schemas';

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

export const getDepartments = async (query: GetDepartmentsSchema) => {
  const departmentsPromise = prisma.department.findMany({
    take: query.limit,
    skip: query.offset,
  });
  const countPromise = prisma.department.count();
  const [departments, count] = await Promise.all([
    departmentsPromise,
    countPromise,
  ]);
  return {
    departments,
    totalCount: count,
    nextPage: query.offset + query.limit < count ? query.page + 1 : null,
  };
};
