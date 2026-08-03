import { validateEnvironment } from './env.validation';

const validEnvironment = {
  API_HOST: '127.0.0.1',
  API_PORT: '4000',
  WEB_URL: 'http://localhost:5173',
  DATABASE_URL: 'postgresql://user:password@localhost:5432/wayo',
  REDIS_HOST: 'localhost',
  REDIS_PORT: '6379',
  JWT_ACCESS_SECRET: 'access-secret-with-at-least-32-characters',
  JWT_REFRESH_SECRET: 'refresh-secret-with-at-least-32-characters',
};

describe('validateEnvironment', () => {
  it('normalizes feature flags and numeric ports', () => {
    expect(validateEnvironment(validEnvironment)).toEqual(expect.objectContaining({
      API_HOST: '127.0.0.1',
      API_PORT: 4000,
      REDIS_PORT: 6379,
      DATABASE_CONNECT: 'true',
      REDIS_ENABLED: 'false',
      SCENARIO_DATA_ENABLED: 'false',
      JWT_ACCESS_EXPIRES_IN: '15m',
      JWT_REFRESH_EXPIRES_IN: '7d',
    }));
  });

  it('rejects missing or short security secrets', () => {
    expect(() => validateEnvironment({ ...validEnvironment, JWT_ACCESS_SECRET: 'too-short' }))
      .toThrow('JWT_ACCESS_SECRET');
  });

  it('rejects unsupported token duration formats', () => {
    expect(() => validateEnvironment({ ...validEnvironment, JWT_REFRESH_EXPIRES_IN: 'one-week' }))
      .toThrow('JWT_REFRESH_EXPIRES_IN');
  });
});
