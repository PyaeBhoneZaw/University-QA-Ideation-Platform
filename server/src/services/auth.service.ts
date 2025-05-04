import { LoginSchema } from '../schemas/auth.schemas';
import {
  InvalidCredentialsError,
  UnableToLoginError,
} from '../errors/auth.errors';
import {
  comparePassword,
  generateSessionToken,
  hashPassword,
} from '../utils/auth.utils';
import prisma from '../prisma';
import UAParser from 'ua-parser-js';
import { AppError } from '../utils/errors.utils';

async function trackUserAgent(userId: number, userAgentString: string) {
  try {
    const parser = new UAParser(userAgentString);
    const ua = parser.getResult();

    const userAgentExists = await prisma.userAgent.findFirst({
      where: {
        userId,
      },
    });
    if (userAgentExists) {
      await prisma.userAgent.update({
        where: {
          id: userAgentExists.id,
        },
        data: {
          browser: ua.browser.name || 'Unknown',
          os: ua.os.name || 'Unknown',
          device: ua.device.type || ua.device.vendor || 'Desktop',
        },
      });
      return;
    }
    await prisma.userAgent.create({
      data: {
        userId,
        browser: ua.browser.name || 'Unknown',
        os: ua.os.name || 'Unknown',
        device: ua.device.type || ua.device.vendor || 'Desktop',
      },
    });
  } catch (error) {
    console.error('Error tracking user agent:', error);
  }
}

export async function login({ email, password }: LoginSchema, req: any) {
  const user = await prisma.user.findFirst({
    where: { email },
  });
  if (!user) {
    throw new InvalidCredentialsError();
  }

  if (!(await comparePassword(user.password, password))) {
    throw new InvalidCredentialsError();
  }

  if (user.isDisabled) {
    throw new UnableToLoginError();
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      isFirstLogin: false,
      lastLogin: new Date(),
    },
    omit: {
      password: true,
    },
    include: {
      department: true,
    },
  });

  const token = generateSessionToken();
  const session = await prisma.session.create({
    data: {
      expiredAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 1 day
      token,
      userId: user.id,
    },
  });
  const { password: _1, ...safeUser } = user;

  const userAgentString = req.headers['user-agent'];
  if (userAgentString) {
    await trackUserAgent(user.id, userAgentString);
  }

  await updateAcademicYear();

  return { user: safeUser, token, session };
}

export async function findSessionByToken(token: string) {
  return prisma.session.findFirst({
    where: { token },
    include: {
      user: {
        omit: {
          password: true,
        },
        include: {
          department: true,
        },
      },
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

export async function resetPassword(userId: number, newPassword: string) {
  const hashedPassword = await hashPassword(newPassword);
  await prisma.user.update({
    where: { id: userId },
    data: {
      password: hashedPassword,
    },
  });
  return;
}

export async function updatePassword(
  userId: number,
  oldPassword: string,
  newPassword: string,
) {
  const user = await prisma.user.findFirst({
    where: { id: userId },
  });
  if (!user || !(await comparePassword(user.password, oldPassword))) {
    throw new InvalidCredentialsError();
  }

  if (user.isDisabled) {
    throw new AppError('Unable to update password', 403);
  }

  const hashedPassword = await hashPassword(newPassword);

  await prisma.user.update({
    where: { id: userId },
    data: {
      password: hashedPassword,
    },
  });
  return;
}

/**
 * Instead of running cron job to update academic year, we can run this function
 * on every login
 */
async function updateAcademicYear() {
  const activeAcademicYear = await prisma.academicYear.findFirst({
    where: {
      isActive: true,
    },
  });
  if (activeAcademicYear) {
    const currentDate = new Date();

    if (currentDate > activeAcademicYear.finalDate) {
      await prisma.academicYear.update({
        where: {
          id: activeAcademicYear.id,
        },
        data: {
          isActive: false,
        },
      });
    } else {
      await prisma.academicYear.update({
        where: {
          id: activeAcademicYear.id,
        },
        data: {
          isActive: true,
        },
      });
    }
  }
}
