import { Prisma } from '@prisma/client';
import { ROLES } from '../constants/role.constants';
import {
  DepartmentNotFoundError,
  DepartmentWithSameNameError,
} from '../errors/department.errors';
import prisma from '../prisma';
import {
  CreateDepartmentSchema,
  GetDepartmentsSchema,
} from '../schemas/department.schemas';

type DbDepartment = Prisma.DepartmentGetPayload<{
  include: {
    user: {
      omit: {
        password: true;
      };
    };
  };
}>;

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
    include: {
      user: {
        where: {
          role: ROLES.QA_COOR,
        },
        omit: {
          password: true,
        },
      },
    },
  });
  const countPromise = prisma.department.count();
  const [departments, count] = await Promise.all([
    departmentsPromise,
    countPromise,
  ]);
  return {
    departments: departments.map(mapDepartment),
    totalCount: count,
    nextPage: query.offset + query.limit < count ? query.page + 1 : null,
  };
};

export const getDepartmentById = async (id: number) => {
  const result = await prisma.department.findUnique({
    where: { id },
    include: {
      user: {
        where: {
          role: ROLES.QA_COOR,
        },
        omit: {
          password: true,
        },
      },
    },
  });
  return result ? mapDepartment(result) : null;
};

export const deleteDepartment = async (id: number) => {
  const department = await prisma.department.findUnique({
    where: { id },
  });
  if (!department) {
    throw new DepartmentNotFoundError(id);
  }
  await prisma.department.delete({
    where: { id },
  });
  return department;
};

export const updateDepartment = async (
  id: number,
  data: CreateDepartmentSchema,
) => {
  const department = await prisma.department.findUnique({
    where: { id },
  });
  if (!department) {
    throw new DepartmentNotFoundError(id);
  }
  const updatedDepartment = await prisma.department.update({
    where: { id },
    data: {
      name: data.name,
    },
  });
  return updatedDepartment;
};

function mapDepartment(payload: DbDepartment) {
  const { user, ...rest } = payload;
  return {
    ...rest,
    qaCoordinator: user.find((u) => u.role === ROLES.QA_COOR) || null,
  };
}
