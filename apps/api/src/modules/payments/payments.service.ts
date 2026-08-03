import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { IntegrationStatus, PaymentStatus, Prisma } from '@prisma/client';
import { integrationMetadata } from '../../common/integrations/integration-metadata';
import { assertScenarioEnabled } from '../../common/scenarios/scenario-mode';
import { toPrismaJson } from '../../common/utils/prisma-json';
import { PrismaService } from '../../prisma/prisma.service';
import { QueueService } from '../../queues/queue.service';
import { CancelPaymentDto } from './dto/cancel-payment.dto';
import { ConfirmPaymentDto } from './dto/confirm-payment.dto';
import { PreparePaymentDto } from './dto/prepare-payment.dto';
import { IdempotencyService } from './idempotency.service';

const INTERNAL_PAYMENT_PROVIDER = 'INTERNAL_PAYMENT_LOGIC';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly idempotency: IdempotencyService,
    private readonly queue: QueueService,
    private readonly config: ConfigService,
  ) {}

  prepare(userId: string, key: string, dto: PreparePaymentDto) {
    return this.idempotency.execute(key, 'payments.prepare', userId, dto, async () => {
      assertScenarioEnabled(this.config, 'Internal payment state transitions');
      const payment = await this.prisma.payment.create({
        data: {
          userId,
          orderId: dto.orderId,
          amount: new Prisma.Decimal(dto.amount),
          currency: dto.currency.toUpperCase(),
          status: PaymentStatus.PREPARED,
          providerCode: INTERNAL_PAYMENT_PROVIDER,
          metadata: {
            integrationStatus: IntegrationStatus.MOCK_ONLY,
            executionMode: 'LOGIC_ONLY',
            externalProviderConnected: false,
            rawCardDataStored: false,
          },
          attempts: {
            create: {
              action: 'PREPARE',
              status: 'SUCCEEDED',
              request: toPrismaJson(dto),
            },
          },
        },
      });
      return {
        paymentId: payment.id,
        status: payment.status,
        amount: payment.amount.toString(),
        currency: payment.currency,
        checkoutUrl: null,
        executionMode: 'LOGIC_ONLY',
        fundsCaptured: false,
        ...integrationMetadata(payment.providerCode),
      };
    });
  }

  confirm(userId: string, key: string, dto: ConfirmPaymentDto) {
    return this.idempotency.execute(key, 'payments.confirm', userId, dto, async () => {
      assertScenarioEnabled(this.config, 'Internal payment state transitions');
      const payment = await this.findOwnedPayment(userId, dto.paymentId);
      if (payment.status === PaymentStatus.CONFIRMED) return this.toResponse(payment);
      if (payment.status !== PaymentStatus.PREPARED) {
        throw new ConflictException(`Payment cannot be confirmed from status ${payment.status}`);
      }

      let confirmed;
      try {
        confirmed = await this.prisma.payment.update({
          where: { id: payment.id, status: PaymentStatus.PREPARED },
          data: {
            status: PaymentStatus.CONFIRMED,
            providerPaymentKey: null,
            confirmedAt: new Date(),
            attempts: {
              create: {
                action: 'CONFIRM',
                status: 'SUCCEEDED',
                request: { executionMode: 'LOGIC_ONLY', externalProviderConnected: false, rawCardDataStored: false },
              },
            },
          },
        });
      } catch (error) {
        this.rethrowConcurrentUpdate(error, 'Payment confirmation is already in progress');
      }
      await this.queue.add('payment-reconciliation', 'payment.confirmed', { paymentId: confirmed.id });
      return this.toResponse(confirmed);
    });
  }

  cancel(userId: string, paymentId: string, key: string, dto: CancelPaymentDto) {
    return this.idempotency.execute(key, `payments.${paymentId}.cancel`, userId, dto, async () => {
      assertScenarioEnabled(this.config, 'Internal payment state transitions');
      const payment = await this.findOwnedPayment(userId, paymentId);
      const cancellableStatuses: PaymentStatus[] = [PaymentStatus.CONFIRMED, PaymentStatus.PARTIALLY_CANCELLED];
      if (!cancellableStatuses.includes(payment.status)) {
        throw new ConflictException(`Payment cannot be cancelled from status ${payment.status}`);
      }

      const fullAmount = new Prisma.Decimal(payment.amount);
      const previouslyCancelled = new Prisma.Decimal(payment.cancelledAmount);
      const remainingAmount = fullAmount.minus(previouslyCancelled);
      const amount = new Prisma.Decimal(dto.amount ?? remainingAmount);
      if (amount.lessThanOrEqualTo(0)) throw new BadRequestException('Cancellation amount must be positive');
      if (amount.greaterThan(remainingAmount)) {
        throw new BadRequestException('Cancellation amount exceeds remaining payment amount');
      }

      const totalCancelled = previouslyCancelled.plus(amount);
      const status = totalCancelled.equals(fullAmount) ? PaymentStatus.CANCELLED : PaymentStatus.PARTIALLY_CANCELLED;
      let cancelled;
      try {
        cancelled = await this.prisma.payment.update({
          where: {
            id: paymentId,
            status: payment.status,
            cancelledAmount: payment.cancelledAmount,
          },
          data: {
            status,
            cancelledAmount: totalCancelled,
            cancelledAt: new Date(),
            attempts: {
              create: {
                action: 'CANCEL',
                status: 'SUCCEEDED',
                request: { amount: amount.toString(), reason: dto.reason },
              },
            },
          },
        });
      } catch (error) {
        this.rethrowConcurrentUpdate(error, 'Payment cancellation state changed; retry the request');
      }
      return { ...this.toResponse(cancelled), reason: dto.reason };
    });
  }

  private async findOwnedPayment(userId: string, paymentId: string) {
    const payment = await this.prisma.payment.findFirst({ where: { id: paymentId, userId } });
    if (!payment) throw new NotFoundException('Payment not found');
    return payment;
  }

  private rethrowConcurrentUpdate(error: unknown, message: string): never {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      throw new ConflictException(message);
    }
    throw error;
  }

  private toResponse(payment: {
    id: string;
    status: PaymentStatus;
    amount: Prisma.Decimal;
    cancelledAmount: Prisma.Decimal;
    currency: string;
    providerCode: string;
  }) {
    return {
      paymentId: payment.id,
      status: payment.status,
      amount: payment.amount.toString(),
      cancelledAmount: payment.cancelledAmount.toString(),
      currency: payment.currency,
      executionMode: 'LOGIC_ONLY',
      fundsCaptured: false,
      ...integrationMetadata(payment.providerCode),
    };
  }
}
