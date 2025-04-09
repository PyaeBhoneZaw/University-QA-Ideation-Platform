import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../utils/auth.utils';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await hashPassword('qa1234');

  const admin = await prisma.user.create({
    data: {
      email: 'qa@gmail.com',
      password: hashedPassword,
      fullname: 'QA user',
      role: 'QA_COOR',
      phone: '1234567890',
    },
  });

  console.log('QA user created:', admin);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
