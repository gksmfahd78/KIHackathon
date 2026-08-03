import { isDuration } from './duration';

type Environment = Record<string, unknown>;

export function validateEnvironment(input: Environment): Environment {
  const environment = { ...input };

  environment.NODE_ENV = optionalString(input, 'NODE_ENV', 'development');
  environment.API_HOST = requiredString(input, 'API_HOST');
  environment.API_PORT = parsePort(input, 'API_PORT');
  environment.WEB_URL = requiredString(input, 'WEB_URL');
  environment.DATABASE_URL = requiredString(input, 'DATABASE_URL');
  environment.DATABASE_CONNECT = parseBoolean(input, 'DATABASE_CONNECT', true) ? 'true' : 'false';
  environment.REDIS_ENABLED = parseBoolean(input, 'REDIS_ENABLED', false) ? 'true' : 'false';
  environment.SCENARIO_DATA_ENABLED = parseBoolean(input, 'SCENARIO_DATA_ENABLED', false) ? 'true' : 'false';
  environment.REDIS_HOST = requiredString(input, 'REDIS_HOST');
  environment.REDIS_PORT = parsePort(input, 'REDIS_PORT');
  environment.JWT_ACCESS_SECRET = requiredString(input, 'JWT_ACCESS_SECRET', 32);
  environment.JWT_REFRESH_SECRET = requiredString(input, 'JWT_REFRESH_SECRET', 32);
  const accessExpiry = optionalString(input, 'JWT_ACCESS_EXPIRES_IN', '15m');
  const refreshExpiry = optionalString(input, 'JWT_REFRESH_EXPIRES_IN', '7d');
  if (!isDuration(accessExpiry)) throw new Error('JWT_ACCESS_EXPIRES_IN must use formats such as 15m or 1h');
  if (!isDuration(refreshExpiry)) throw new Error('JWT_REFRESH_EXPIRES_IN must use formats such as 7d or 24h');
  environment.JWT_ACCESS_EXPIRES_IN = accessExpiry;
  environment.JWT_REFRESH_EXPIRES_IN = refreshExpiry;

  return environment;
}

function requiredString(input: Environment, key: string, minLength = 1): string {
  const value = input[key];
  if (typeof value !== 'string' || value.length < minLength) {
    throw new Error(`${key} is required and must be at least ${minLength} characters`);
  }
  return value;
}

function optionalString(input: Environment, key: string, fallback: string): string {
  const value = input[key];
  return typeof value === 'string' && value.length > 0 ? value : fallback;
}

function parseBoolean(input: Environment, key: string, fallback: boolean): boolean {
  const value = input[key];
  if (value === undefined || value === '') return fallback;
  if (value === true || value === 'true') return true;
  if (value === false || value === 'false') return false;
  throw new Error(`${key} must be true or false`);
}

function parsePort(input: Environment, key: string): number {
  const raw = input[key];
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > 65_535) throw new Error(`${key} must be a valid port`);
  return value;
}
