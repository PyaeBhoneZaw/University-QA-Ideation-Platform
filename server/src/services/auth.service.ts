import { LoginSchema } from '../schemas/auth.schemas';
import { InvalidCredentialsError } from '../errors/auth.errors';
import { comparePassword, generateSessionToken } from '../utils/auth.utils';
import prisma from '../prisma';

export async function login({ email, password }: LoginSchema) {
  const user = await prisma.user.findFirst({
    where: { email },
    select: {
      id: true,
      email: true,
      password: true,
    },
  });
  if (!user || !(await comparePassword(user.password, password))) {
    throw new InvalidCredentialsError();
  }

  const token = generateSessionToken();
  const session = await prisma.session.create({
    data: {
      expiredAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 1 day
      token,
      userId: user.id,
    },
  });
  const { password: _1, ...safeUser } = user;
  return { user: safeUser, token, session };
}

export async function findSessionByToken(token: string) {
  return prisma.session.findFirst({
    where: { token },
    include: {
      user: true,
    },
  });
}

export async function logout(token: string) {
  const session = await prisma.session.findFirst({
    where: { token },
  });

  if (session) {
    await prisma.session.delete({
      where: { id: session.id },
    });
  }
}

export async function getUserById(id: number) {
  return prisma.user.findFirst({
    where: { id },
  });
}
