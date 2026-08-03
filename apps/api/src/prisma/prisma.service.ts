import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor(private readonly config: ConfigService) {
    super();
  }

  async onModuleInit() {
    if (this.config.getOrThrow<string>('DATABASE_CONNECT') === 'true') await this.$connect();
  }

  async onModuleDestroy() {
    if (this.config.getOrThrow<string>('DATABASE_CONNECT') === 'true') await this.$disconnect();
  }
}
