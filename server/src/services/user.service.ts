import { CreateUserSchema } from '../schemas/user.schemas';
import { UserWithSameEmailError } from '../errors/user.errors';
import { ROLES } from '../constants/role.constants';
import { AppError } from '../utils/errors.utils';
import { hashPassword } from '../utils/auth.utils';
import prisma from '../prisma';

export const getUsers = () => {
  return prisma.user.findMany();
};

export const createUser = async (data: CreateUserSchema) => {
  const userWithSameEmail = await prisma.user.findFirst({
    where: {
      email: data.email,
    },
  });

  if (userWithSameEmail) {
    throw new UserWithSameEmailError(data.fullname);
  }

  if (data.role === ROLES.QA_COOR) {
    const qaCoorWithSameDep = await prisma.user.findFirst({
      where: {
        department: { id: data.departmentId },
        role: ROLES.QA_COOR,
      },
    });

    if (qaCoorWithSameDep) {
      throw new AppError(
        'QA Coordinator already exists in this department',
        409,
      );
    }
  }

  if (data.role === ROLES.QA_MANAGER) {
    const qaManager = await prisma.user.findFirst({
      where: {
        role: ROLES.QA_MANAGER,
      },
    });
    if (qaManager) {
      throw new AppError('QA Manager already exists', 409);
    }
  }

  const hashedPassword = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      department: { connect: { id: data.departmentId } },
      email: data.email,
      fullname: data.fullname,
      phone: data.phone,
      role: data.role,
      password: hashedPassword,
    },
  });
  const { password: _1, ...rest } = user;
  return rest;
};
