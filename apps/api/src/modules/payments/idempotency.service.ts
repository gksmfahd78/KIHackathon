import { ConflictException, Injectable } from '@nestjs/common';
import { IdempotencyStatus } from '@prisma/client';
import { createHash, randomUUID } from 'crypto';
import { toPrismaJson } from '../../common/utils/prisma-json';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';

@Injectable()
export class IdempotencyService {
  constructor(private readonly prisma: PrismaService, private readonly redis: RedisService) {}

  async execute<T extends Record<string, unknown>>(
    key: string,
    endpoint: string,
    userId: string,
    request: unknown,
    handler: () => Promise<T>,
  ): Promise<T> {
    const cacheKey = `idempotency:${userId}:${endpoint}:${key}`;
    const requestHash = createHash('sha256').update(JSON.stringify(request)).digest('hex');
    const cached = await this.redis.getJson<T>(cacheKey);
    if (cached) return cached;

    const existing = await this.prisma.idempotencyRecord.findUnique({
      where: { key_endpoint_userId: { key, endpoint, userId } },
    });
    if (existing) {
      if (existing.requestHash !== requestHash) throw new ConflictException('Idempotency key was reused with a different request');
      if (existing.status === IdempotencyStatus.COMPLETED && existing.responseBody) {
        return existing.responseBody as T;
      }
      if (existing.status === IdempotencyStatus.PROCESSING) throw new ConflictException('Request with this idempotency key is processing');
    }

    const lockKey = `lock:${cacheKey}`;
    const lockToken = randomUUID();
    if (!(await this.redis.acquireLock(lockKey, lockToken, 30_000))) {
      throw new ConflictException('Request with this idempotency key is processing');
    }

    try {
      await this.prisma.idempotencyRecord.upsert({
        where: { key_endpoint_userId: { key, endpoint, userId } },
        update: { status: IdempotencyStatus.PROCESSING, requestHash },
        create: {
          key,
          endpoint,
          userId,
          requestHash,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        },
      });
      const response = await handler();
      await this.prisma.idempotencyRecord.update({
        where: { key_endpoint_userId: { key, endpoint, userId } },
        data: {
          status: IdempotencyStatus.COMPLETED,
          responseCode: 200,
          responseBody: toPrismaJson(response),
        },
      });
      await this.redis.setJson(cacheKey, response, 24 * 60 * 60);
      return response;
    } catch (error) {
      await this.prisma.idempotencyRecord.updateMany({
        where: { key, endpoint, userId },
        data: { status: IdempotencyStatus.FAILED },
      });
      throw error;
    } finally {
      await this.redis.releaseLock(lockKey, lockToken);
    }
  }
}
