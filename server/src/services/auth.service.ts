import { LoginSchema } from '../schemas/auth.schemas';
import { userRepository } from '../repositories/user.repository';
import { InvalidCredentialsError } from '../errors/auth.errors';
import { sessionRepository } from '../repositories/session.repository';
import { comparePassword, generateSessionToken } from '../utils/auth.utils';

export async function login({ email, password }: LoginSchema) {
  const user = await userRepository.findOne({
    where: { email },
    select: ['id', 'email', 'password'],
  });
  console.log({ email, user });
  if (!user || !(await comparePassword(user.password, password))) {
    throw new InvalidCredentialsError();
  }

  const token = generateSessionToken();
  const session = sessionRepository.create({
    expiredAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 1 day
    token,
    user: {
      id: user.id,
    },
  });
  await sessionRepository.save(session);
  const { password: _1, ...safeUser } = user;
  return { user: safeUser, token, session };
}

export async function findSessionByToken(token: string) {
  return sessionRepository.findOne({
    where: { token },
    relations: ['user'],
  });
}

export async function logout(token: string) {
  const session = await sessionRepository.findOne({
    where: { token },
  });

  if (session) {
    await sessionRepository.remove(session);
  }
}

export async function getUserById(id: number) {
  return userRepository.findOneBy({ id });
}
