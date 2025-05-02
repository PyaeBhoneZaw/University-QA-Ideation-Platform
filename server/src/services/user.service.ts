import { CreateUserSchema, GetUsersSchema } from '../schemas/user.schemas';
import { UserWithSameEmailError } from '../errors/user.errors';
import { Role, ROLES } from '../constants/role.constants';
import { AppError } from '../utils/errors.utils';
import { hashPassword } from '../utils/auth.utils';
import prisma from '../prisma';
import { Prisma } from '@prisma/client';

const userValidator = Prisma.validator<Prisma.UserDefaultArgs>()({
  include: {
    department: true,
  },
  omit: {
    password: true,
  },
});

// Add this new function to update login info
export const updateUserLoginInfo = async (userId: number) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new AppError('User not found', 404);
  }

  const updateData: Prisma.UserUpdateInput = {
    lastLogin: new Date(),
  };

  if (user.isFirstLogin) {
    updateData.isFirstLogin = false;
  }

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: updateData,
    ...userValidator,
  });

  return updatedUser;
};

export const getUsers = async (
  query: GetUsersSchema,
  user: { departmentId: number; role: Role },
) => {
  const where: Prisma.UserWhereInput = {};
  if (user.role === 'ADMIN') {
    where.role = {
      not: {
        equals: ROLES.ADMIN,
      },
    };
  }

  if (user.role === 'QA_COOR') {
    where.role = {
      equals: ROLES.STAFF,
    };
    where.departmentId = user.departmentId;
  }

  if (user.role === 'QA_MANAGER') {
    where.role = {
      equals: ROLES.STAFF,
    };
  }

  const [users, totalCount] = await Promise.all([
    prisma.user.findMany({
      where,
      // take: query.limit,
      // skip: query.offset,
      ...userValidator,
    }),
    prisma.user.count({ where }),
  ]);
  return {
    users,
    totalCount,
    nextPage: query.offset > totalCount ? null : query.page + 1,
  };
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

  await checkRole(data);

  const hashedPassword = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      department: { connect: { id: data.departmentId } },
      email: data.email,
      fullname: data.fullname,
      phone: data.phone,
      role: data.role,
      password: hashedPassword,
      isFirstLogin: true, // explicitly set to true
    },
  });
  const { password: _1, ...rest } = user;
  return rest;
};

export const editUser = async (id: number, data: CreateUserSchema) => {
  const user = await prisma.user.findUnique({
    where: {
      id,
    },
  });

  if (!user) {
    throw new AppError('User not found', 404);
  }
  await checkRole(data);

  const updatedUser = await prisma.user.update({
    where: {
      id,
    },
    data: {
      department: { connect: { id: data.departmentId } },
      email: data.email,
      fullname: data.fullname,
      phone: data.phone,
      role: data.role,
    },
  });

  const { password: _1, ...rest } = updatedUser;
  return rest;
};

export const deleteUser = async (id: number) => {
  const user = await prisma.user.findUnique({
    where: {
      id,
    },
  });

  if (!user) {
    throw new AppError('User not found', 404);
  }

  await prisma.user.delete({
    where: {
      id,
    },
  });
};

export const getUserById = async (id: number) => {
  const user = await prisma.user.findUnique({
    where: {
      id,
    },
    ...userValidator,
  });
  return user;
};

export const blockUser = async (id: number) => {
  const user = await prisma.user.findUnique({
    where: { id },
  });

  if (!user) {
    throw new AppError('User not found', 404);
  }

  // await prisma.user.update({
  //   where: { id },
  //   data: { isBlocked: true },
  // });
};

export const unblockUser = async (id: number) => {
  const user = await prisma.user.findUnique({
    where: { id },
  });
  if (!user) {
    throw new AppError('User not found', 404);
  }

  // await prisma.user.update({
  //   where: { id },
  //   data: { isBlocked: false },
  // });
};

export const disableUser = async (id: number) => {
  await assertUser(id);

  await prisma.user.update({
    where: { id },
    data: {
      isDisabled: true,
    },
  });
};

export const enableUser = async (id: number) => {
  await assertUser(id);
  await prisma.user.update({
    where: {
      id,
    },
    data: {
      isDisabled: false,
    },
  });
};

async function assertUser(id: number) {
  const user = await prisma.user.findUnique({
    where: { id },
  });
  if (!user) {
    throw new AppError('User not found', 404);
  }
  return user;
}

async function checkRole(data: { role: string; departmentId: number }) {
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
}
