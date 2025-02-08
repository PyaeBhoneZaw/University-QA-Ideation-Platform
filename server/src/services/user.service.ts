import { CreateUserSchema } from '../schemas/user.schemas';
import { userRepository } from '../repositories/user.repository';
import { UserWithSameEmailError } from '../errors/user.errors';
import { ROLES } from '../constants/role.constants';
import { AppError } from '../utils/errors.utils';
import { hashPassword } from '../utils/auth.utils';

export const getUsers = () => {
  return userRepository.find();
};

export const createUser = async (data: CreateUserSchema) => {
  const userWithSameEmail = await userRepository.findOneBy({
    email: data.email,
  });

  if (userWithSameEmail) {
    throw new UserWithSameEmailError(data.fullname);
  }

  if (data.role === ROLES.QA_COOR) {
    const qaCoorWithSameDep = await userRepository.findOneBy({
      department: { id: data.departmentId },
      role: ROLES.QA_COOR,
    });

    if (qaCoorWithSameDep) {
      throw new AppError(
        'QA Coordinator already exists in this department',
        409,
      );
    }
  }

  if (data.role === ROLES.QA_MANAGER) {
    const qaManager = await userRepository.findOneBy({
      role: ROLES.QA_MANAGER,
    });
    if (qaManager) {
      throw new AppError('QA Manager already exists', 409);
    }
  }

  const hashedPassword = await hashPassword(data.password);

  const user = userRepository.create({
    department: { id: data.departmentId },
    email: data.email,
    fullname: data.fullname,
    phone: data.phone,
    role: data.role,
    password: hashedPassword,
  });
  await userRepository.save(user);
  const { password: _1, ...rest } = user;
  return rest;
};
