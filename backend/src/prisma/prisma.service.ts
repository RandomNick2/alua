import { Injectable } from '@nestjs/common';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import { PrismaClient } from '../../generated/prisma/client';
import 'dotenv/config';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    const adapter = new PrismaLibSql({
      url: `file:${process.env.DATABASE_URL || './dev.db'}`,
    });
    super({ adapter } as any);
  }
}
