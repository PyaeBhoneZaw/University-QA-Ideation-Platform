import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../utils/auth.utils';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await hashPassword('admin123');
  
  const admin = await prisma.user.create({
    data: {
      email: 'admin@admin.com',
      password: hashedPassword,
      fullname: 'Admin User',
      role: 'ADMIN',
      phone: '1234567890',
    },
  });

  console.log('Admin user created:', admin);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 