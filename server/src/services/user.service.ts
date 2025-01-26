import { CreateUserSchema } from '../schemas/user.schemas';
import { UserWithSameNameError } from '../errors/user.errors';
import { userRepository } from '../repositories/user.repository';

export const getUsers = () => {
  return userRepository.find();
};

export const createUser = async (data: CreateUserSchema) => {
  const userWithSameName = await userRepository.findByName(data.name);

  if (userWithSameName) {
    throw new UserWithSameNameError(data.name);
  }

  const user = userRepository.create(data);
  return userRepository.save(user);
};
