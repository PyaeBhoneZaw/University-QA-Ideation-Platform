import prisma from '../prisma';
import { hashPassword } from '../utils/auth.utils';

async function seed() {
  const [adminDep] = await prisma.department.createManyAndReturn({
    data: [
      { name: 'Admin' },
      { name: 'HR' },
      { name: 'Science' },
      { name: 'IT' },
    ],
  });
  await prisma.user.create({
    data: {
      email: 'admin@example.com',
      fullname: 'Admin',
      role: 'ADMIN',
      password: await hashPassword('Admin123!'),
      phone: '1234567890',
      departmentId: adminDep!.id,
    },
  });
  await prisma.category.create({
    data: {
      name: 'General',
    },
  });
}

seed()
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(0);
  })
  .finally(async () => {
    await prisma.$disconnect();
    process.exit(1);
  });
