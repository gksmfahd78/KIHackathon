import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue } from 'bullmq';

@Injectable()
export class QueueService implements OnModuleDestroy {
  private readonly logger = new Logger(QueueService.name);
  private readonly queues = new Map<string, Queue>();

  constructor(private readonly config: ConfigService) {}

  async add(queueName: string, jobName: string, data: Record<string, unknown>) {
    if (this.config.getOrThrow<string>('REDIS_ENABLED') !== 'true') {
      this.logger.debug(`Queue skipped in local mode: ${queueName}/${jobName}`);
      return { queued: false, mode: 'LOCAL_NOOP' };
    }

    const queue = this.getQueue(queueName);
    const job = await queue.add(jobName, data, {
      attempts: 5,
      backoff: { type: 'exponential', delay: 1000 },
      removeOnComplete: 500,
      removeOnFail: 1000,
    });
    return { queued: true, jobId: job.id };
  }

  async onModuleDestroy() {
    await Promise.all([...this.queues.values()].map((queue) => queue.close()));
  }

  private getQueue(name: string) {
    const existing = this.queues.get(name);
    if (existing) return existing;
    const queue = new Queue(name, {
      connection: {
        host: this.config.getOrThrow<string>('REDIS_HOST'),
        port: this.config.getOrThrow<number>('REDIS_PORT'),
        password: this.config.get<string>('REDIS_PASSWORD') || undefined,
      },
    });
    this.queues.set(name, queue);
    return queue;
  }
}
