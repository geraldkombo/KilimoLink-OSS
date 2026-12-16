import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    if (process.env.DISABLE_DB === 'true') return;
    try {
      await this.$connect();
    } catch (err) {
      const code = (err as { code?: string })?.code ?? 'unknown';
      console.warn(`Database connection failed (${code}), continuing without DB`);
    }
  }

  async onModuleDestroy() {
    if (process.env.DISABLE_DB === 'true') return;
    await this.$disconnect();
  }
}
