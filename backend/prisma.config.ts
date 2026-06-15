import { PrismaLibSql } from '@prisma/adapter-libsql';

const url = `file:${process.env.DATABASE_URL || './dev.db'}`;

export default {
  adapter: new PrismaLibSql({
    url,
  }),
};
