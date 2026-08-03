import { Worker } from 'bullmq';

const connection = {
  host: requiredEnvironmentVariable('REDIS_HOST'),
  port: parsePort(requiredEnvironmentVariable('REDIS_PORT')),
  password: process.env.REDIS_PASSWORD || undefined,
};

const workers = [
  new Worker('notification', async (job) => ({ delivered: true, channel: job.name }), { connection }),
  new Worker('external-sync', async (job) => ({ synced: true, provider: job.data.provider }), { connection }),
  new Worker('payment-reconciliation', async (job) => ({ reconciled: true, paymentId: job.data.paymentId }), { connection }),
];

async function shutdown() {
  await Promise.all(workers.map((worker) => worker.close()));
  process.exit(0);
}

process.on('SIGTERM', () => void shutdown());
process.on('SIGINT', () => void shutdown());

function requiredEnvironmentVariable(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is required`);
  return value;
}

function parsePort(raw: string) {
  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) throw new Error('REDIS_PORT must be a valid port');
  return port;
}
