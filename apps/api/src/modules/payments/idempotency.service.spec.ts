import { ConflictException } from '@nestjs/common';
import { IdempotencyStatus } from '@prisma/client';
import { IdempotencyService } from './idempotency.service';

describe('IdempotencyService', () => {
  const prisma = {
    idempotencyRecord: {
      findUnique: jest.fn(),
      upsert: jest.fn(),
      update: jest.fn(),
      updateMany: jest.fn(),
    },
  };
  const redis = {
    getJson: jest.fn(),
    setJson: jest.fn(),
    acquireLock: jest.fn(),
    releaseLock: jest.fn(),
  };
  const service = new IdempotencyService(prisma as never, redis as never);

  beforeEach(() => {
    jest.clearAllMocks();
    redis.getJson.mockResolvedValue(null);
    redis.acquireLock.mockResolvedValue(true);
    redis.releaseLock.mockResolvedValue(undefined);
    prisma.idempotencyRecord.findUnique.mockResolvedValue(null);
    prisma.idempotencyRecord.upsert.mockResolvedValue({});
    prisma.idempotencyRecord.update.mockResolvedValue({});
  });

  it('returns a cached response without running the handler', async () => {
    redis.getJson.mockResolvedValue({ paymentId: 'existing' });
    const handler = jest.fn();

    const result = await service.execute('key-12345678', 'payments.prepare', 'user-id', { amount: 1000 }, handler);

    expect(result).toEqual({ paymentId: 'existing' });
    expect(handler).not.toHaveBeenCalled();
  });

  it('rejects reuse of a key with a different request payload', async () => {
    prisma.idempotencyRecord.findUnique.mockResolvedValue({
      requestHash: 'different-hash',
      status: IdempotencyStatus.COMPLETED,
      responseBody: { paymentId: 'old' },
    });

    await expect(service.execute('key-12345678', 'payments.prepare', 'user-id', { amount: 1000 }, async () => ({ ok: true })))
      .rejects.toThrow(ConflictException);
  });

  it('stores and returns the first successful result', async () => {
    const result = await service.execute(
      'key-12345678',
      'payments.prepare',
      'user-id',
      { amount: 1000 },
      async () => ({ paymentId: 'new-payment' }),
    );

    expect(result).toEqual({ paymentId: 'new-payment' });
    expect(prisma.idempotencyRecord.update).toHaveBeenCalledWith(expect.objectContaining({
      data: expect.objectContaining({ status: IdempotencyStatus.COMPLETED }),
    }));
    expect(redis.releaseLock).toHaveBeenCalled();
  });
});
