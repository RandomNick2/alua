import * as bcrypt from 'bcrypt';
import 'dotenv/config';
import { PrismaService } from '../src/prisma/prisma.service';

const prisma = new PrismaService();

async function main() {
  const email = 'admin@college.kz';
  const password = 'admin123';

  const exists = await prisma.user.findUnique({
    where: { email },
  });

  if (exists) {
    console.log('Admin already exists');
    return;
  }

  const hash = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      email,
      password: hash,
      role: 'ADMIN',
    },
  });

  console.log('Admin created');
}

main();
