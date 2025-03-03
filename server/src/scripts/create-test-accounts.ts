import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../utils/auth.utils';

const prisma = new PrismaClient();

async function main() {
  const password = await hashPassword('123456');
  
  // Create QA Manager with a different email
  const qaEmail = 'qa2@example.com';
  let qaManager = await prisma.user.findUnique({ where: { email: qaEmail } });
  if (!qaManager) {
    qaManager = await prisma.user.create({
      data: {
        email: qaEmail,
        password: password,
        fullname: 'QA Manager 2',
        role: 'QA_Manager',
        phone: '1234567890',
      },
    });
    console.log('New QA Manager created:', qaManager);
  }



  // Create Normal User
  const userEmail = 'user@example.com';
  let user = await prisma.user.findUnique({ where: { email: userEmail } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        email: userEmail,
        password: password,
        fullname: 'Normal User',
        role: 'User',
        phone: '1234567892',
      },
    });
    console.log('Normal User created:', user);
  } else {
    console.log('Normal User already exists');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 