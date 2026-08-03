import { BadRequestException, ConflictException } from '@nestjs/common';
import { PaymentStatus, Prisma } from '@prisma/client';
import { PaymentsService } from './payments.service';

describe('PaymentsService', () => {
  const prisma = {
    payment: {
      findFirst: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
  };
  const idempotency = {
    execute: jest.fn((_key, _scope, _userId, _request, handler) => handler()),
  };
  const queue = { add: jest.fn() };
  const config = { getOrThrow: jest.fn(() => 'true') };
  const service = new PaymentsService(prisma as never, idempotency as never, queue as never, config as never);

  const payment = (status: PaymentStatus, cancelledAmount = 0) => ({
    id: '858fe8de-31a5-4dd6-a798-84c93249bd48',
    userId: 'user-id',
    orderId: null,
    providerCode: 'INTERNAL_PAYMENT_LOGIC',
    providerPaymentKey: null,
    amount: new Prisma.Decimal(10_000),
    cancelledAmount: new Prisma.Decimal(cancelledAmount),
    currency: 'KRW',
    status,
    metadata: null,
    confirmedAt: null,
    cancelledAt: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  beforeEach(() => {
    jest.clearAllMocks();
    idempotency.execute.mockImplementation((_key, _scope, _userId, _request, handler) => handler());
  });

  it('prepares payment state without presenting an external checkout', async () => {
    prisma.payment.create.mockResolvedValue(payment(PaymentStatus.PREPARED));

    const result = await service.prepare('user-id', 'idempotency-key', { amount: 10_000, currency: 'KRW' });

    expect(result).toEqual(expect.objectContaining({
      checkoutUrl: null,
      executionMode: 'LOGIC_ONLY',
      fundsCaptured: false,
      provider: 'INTERNAL_PAYMENT_LOGIC',
    }));
    expect(prisma.payment.create).toHaveBeenCalledWith(expect.objectContaining({
      data: expect.objectContaining({ providerCode: 'INTERNAL_PAYMENT_LOGIC' }),
    }));
  });

  it('returns an already confirmed payment without confirming it twice', async () => {
    prisma.payment.findFirst.mockResolvedValue(payment(PaymentStatus.CONFIRMED));

    const result = await service.confirm('user-id', 'idempotency-key', {
      paymentId: '858fe8de-31a5-4dd6-a798-84c93249bd48',
    });

    expect(result.status).toBe(PaymentStatus.CONFIRMED);
    expect(prisma.payment.update).not.toHaveBeenCalled();
    expect(queue.add).not.toHaveBeenCalled();
  });

  it('rejects cancellation before payment confirmation', async () => {
    prisma.payment.findFirst.mockResolvedValue(payment(PaymentStatus.PREPARED));

    await expect(service.cancel('user-id', 'payment-id', 'idempotency-key', { reason: 'Customer request' }))
      .rejects.toThrow(ConflictException);
  });

  it('tracks cumulative partial cancellation amounts', async () => {
    prisma.payment.findFirst.mockResolvedValue(payment(PaymentStatus.PARTIALLY_CANCELLED, 3_000));
    prisma.payment.update.mockResolvedValue(payment(PaymentStatus.PARTIALLY_CANCELLED, 7_000));

    const result = await service.cancel('user-id', 'payment-id', 'idempotency-key', {
      reason: 'Changed itinerary',
      amount: 4_000,
    });

    expect(result.cancelledAmount).toBe('7000');
    expect(prisma.payment.update).toHaveBeenCalledWith(expect.objectContaining({
      data: expect.objectContaining({ cancelledAmount: new Prisma.Decimal(7_000) }),
    }));
  });

  it('rejects cancellation above the remaining amount', async () => {
    prisma.payment.findFirst.mockResolvedValue(payment(PaymentStatus.PARTIALLY_CANCELLED, 8_000));

    await expect(service.cancel('user-id', 'payment-id', 'idempotency-key', {
      reason: 'Changed itinerary',
      amount: 3_000,
    })).rejects.toThrow(BadRequestException);
    expect(prisma.payment.update).not.toHaveBeenCalled();
  });
});
