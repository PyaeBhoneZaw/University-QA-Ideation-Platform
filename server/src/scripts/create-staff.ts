import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../utils/auth.utils';

const prisma = new PrismaClient();

async function main() {
  const password = await hashPassword('123456');
  
  // Create Staff with a different email
  const staffEmail = 'staff2@example.com';
  let staff = await prisma.user.findUnique({ where: { email: staffEmail } });
  if (!staff) {
    staff = await prisma.user.create({
      data: {
        email: staffEmail,
        password: password,
        fullname: 'Staff Member 2',
        role: 'Staff',
        phone: '1234567891',
      },
    });
    console.log('New Staff created:', staff);
  } else {
    console.log('Staff already exists');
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