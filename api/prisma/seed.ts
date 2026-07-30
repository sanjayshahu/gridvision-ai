import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';
import 'dotenv/config';

// Create PostgreSQL adapter with connection string
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL || '',
});

// Pass adapter to PrismaClient
const prisma = new PrismaClient({ adapter });

async function main() {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Hash password
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Define users with their roles
    const usersData = [
      {
        email: 'admin@gridvision.ai',
        password: hashedPassword,
        firstName: 'Admin',
        lastName: 'GridVision',
        role: 'ADMIN' as const,
        isVerified: true,
      },
      {
        email: 'john.doe@example.com',
        password: hashedPassword,
        firstName: 'John',
        lastName: 'Doe',
        role: 'MANAGER' as const,
        isVerified: true,
      },
      {
        email: 'jane.smith@example.com',
        password: hashedPassword,
        firstName: 'Jane',
        lastName: 'Smith',
        role: 'USER' as const,
        isVerified: true,
      },
      {
        email: 'bob.johnson@example.com',
        password: hashedPassword,
        firstName: 'Bob',
        lastName: 'Johnson',
        role: 'USER' as const,
        isVerified: false,
      },
      {
        email: 'alice.wonderland@example.com',
        password: hashedPassword,
        firstName: 'Alice',
        lastName: 'Wonderland',
        role: 'MANAGER' as const,
        isVerified: true,
      },
      {
        email: 'charlie.brown@example.com',
        password: hashedPassword,
        firstName: 'Charlie',
        lastName: 'Brown',
        role: 'USER' as const,
        isVerified: false,
      },
    ];

    // Create users using upsert to avoid duplicates
    for (const userData of usersData) {
      const user = await prisma.user.upsert({
        where: { email: userData.email },
        update: userData,
        create: userData,
      });
      console.log(`✅ ${user.email} (${user.role}) - ${user.isVerified ? '✅ Verified' : '❌ Not verified'}`);
    }
    
    // Display summary
    const totalUsers = await prisma.user.count();
    const adminCount = await prisma.user.count({ where: { role: 'ADMIN' } });
    const managerCount = await prisma.user.count({ where: { role: 'MANAGER' } });
    const userCount = await prisma.user.count({ where: { role: 'USER' } });
    const verifiedCount = await prisma.user.count({ where: { isVerified: true } });
    
    console.log('\n📊 Summary:');
    console.log(`   Total users: ${totalUsers}`);
    console.log(`   Admins: ${adminCount}`);
    console.log(`   Managers: ${managerCount}`);
    console.log(`   Regular Users: ${userCount}`);
    console.log(`   Verified users: ${verifiedCount}`);
    
    console.log('\n✅ Seeding complete!');
    
  } catch (e) {
    console.error('❌ Error:', e);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();