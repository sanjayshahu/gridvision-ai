import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt'; // or your preferred hashing library

const prisma = new PrismaClient();

async function main() {
  // Hash password (you should always hash passwords!)
  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create a single user
  const user = await prisma.user.create({
    data: {
      id: 'user-1',
      email: 'john.doe@example.com',
      password: hashedPassword,
      firstName: 'John',
      lastName: 'Doe',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  });
  console.log('Created user:', user);

  // Create multiple users
  const users = await prisma.user.createMany({
    data: [
      {
        id: 'user-2',
        email: 'jane.smith@example.com',
        password: hashedPassword,
        firstName: 'Jane',
        lastName: 'Smith',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'user-3',
        email: 'bob.johnson@example.com',
        password: hashedPassword,
        firstName: 'Bob',
        lastName: 'Johnson',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
  });
  console.log('Created users:', users);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });