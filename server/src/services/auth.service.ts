import { LoginSchema } from '../schemas/auth.schemas';
import { InvalidCredentialsError } from '../errors/auth.errors';
import { comparePassword, generateSessionToken } from '../utils/auth.utils';
import prisma from '../prisma';
import UAParser from 'ua-parser-js';

async function trackUserAgent(userId: number, userAgentString: string) {
  try {
    const parser = new UAParser(userAgentString);
    const ua = parser.getResult();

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
  if (!user || !(await comparePassword(user.password, password))) {
    throw new InvalidCredentialsError();
  }

    // Update login info first
    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        isFirstLogin: false,
        lastLogin: new Date()
      },
      omit: {
        password: true
      },
      include: {
        department: true
      }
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
