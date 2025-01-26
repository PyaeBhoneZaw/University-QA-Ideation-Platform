import bcrypt from 'bcrypt';
import crypto from 'node:crypto';
import { LoginSchema } from '../schemas/auth.schemas';
import { User } from '../entities/user.entity';
import { userRepository } from '../repositories/user.repository';
import { InvalidCredentialsError } from '../errors/auth.errors';
import { sessionRepository } from '../repositories/session.repository';

export async function login({ username, password }: LoginSchema) {
  const user = await userRepository.findOne({
    where: { username },
    select: ['id', 'username', 'password'],
  });
  if (!user || !(await verifyPassword(user, password))) {
    throw new InvalidCredentialsError();
  }

  const token = generateSessionToken(user);
  const session = sessionRepository.create({
    expiredAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 1 day
    token,
    user,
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

function verifyPassword(user: User, password: string) {
  return bcrypt.compare(password, user.password);
}

function generateSessionToken(user: User) {
  const token = crypto.randomBytes(32).toString('hex');
  return token;
}
