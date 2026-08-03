import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

interface MemoryEntry {
  value: string;
  expiresAt: number;
}

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private readonly memory = new Map<string, MemoryEntry>();
  private client?: Redis;

  constructor(private readonly config: ConfigService) {}

  async onModuleInit() {
    if (this.config.getOrThrow<string>('REDIS_ENABLED') !== 'true') {
      this.logger.warn('Redis disabled; using process-local cache for development');
      return;
    }

    this.client = new Redis({
      host: this.config.getOrThrow<string>('REDIS_HOST'),
      port: this.config.getOrThrow<number>('REDIS_PORT'),
      password: this.config.get<string>('REDIS_PASSWORD') || undefined,
      lazyConnect: true,
      maxRetriesPerRequest: 1,
    });
    await this.client.connect();
  }

  async onModuleDestroy() {
    if (this.client) await this.client.quit();
  }

  async getJson<T>(key: string): Promise<T | null> {
    const raw = this.client ? await this.client.get(key) : this.getMemory(key);
    return raw ? JSON.parse(raw) as T : null;
  }

  async setJson(key: string, value: unknown, ttlSeconds: number) {
    const raw = JSON.stringify(value);
    if (this.client) {
      await this.client.set(key, raw, 'EX', ttlSeconds);
    } else {
      this.memory.set(key, { value: raw, expiresAt: Date.now() + ttlSeconds * 1000 });
    }
  }

  async acquireLock(key: string, token: string, ttlMs: number): Promise<boolean> {
    if (this.client) return (await this.client.set(key, token, 'PX', ttlMs, 'NX')) === 'OK';
    if (this.getMemory(key)) return false;
    this.memory.set(key, { value: token, expiresAt: Date.now() + ttlMs });
    return true;
  }

  async releaseLock(key: string, token: string) {
    if (this.client) {
      await this.client.eval(
        'if redis.call("get", KEYS[1]) == ARGV[1] then return redis.call("del", KEYS[1]) else return 0 end',
        1,
        key,
        token,
      );
      return;
    }
    if (this.getMemory(key) === token) this.memory.delete(key);
  }

  private getMemory(key: string) {
    const entry = this.memory.get(key);
    if (!entry) return null;
    if (entry.expiresAt <= Date.now()) {
      this.memory.delete(key);
      return null;
    }
    return entry.value;
  }
}
