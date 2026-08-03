import { UserRole, UserType } from '@prisma/client';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  const prisma = {
    user: { create: jest.fn() },
    refreshSession: { create: jest.fn() },
  };
  const jwt = { signAsync: jest.fn() };
  const configValues: Record<string, string> = {
    JWT_ACCESS_SECRET: 'access-secret-with-at-least-32-characters',
    JWT_REFRESH_SECRET: 'refresh-secret-with-at-least-32-characters',
    JWT_ACCESS_EXPIRES_IN: '15m',
    JWT_REFRESH_EXPIRES_IN: '7d',
  };
  const config = { getOrThrow: jest.fn((key: string) => configValues[key]) };
  const service = new AuthService(prisma as never, jwt as never, config as never);

  beforeEach(() => {
    jest.clearAllMocks();
    prisma.user.create.mockResolvedValue({
      id: '74d52fe2-2ee4-48a9-8b67-fb20c5d45058',
      email: 'guest@example.test',
      displayName: 'Guest traveler',
      nationality: null,
      residenceCountry: null,
      userType: UserType.FOREIGN_INBOUND,
      preferredLanguage: 'ko',
      preferredCurrency: 'KRW',
      role: UserRole.USER,
      createdAt: new Date(),
    });
    prisma.refreshSession.create.mockResolvedValue({});
    jwt.signAsync.mockResolvedValueOnce('access-token').mockResolvedValueOnce('refresh-token');
  });

  it('creates a persisted guest user and refresh session', async () => {
    const result = await service.guest('ko', { ipAddress: '127.0.0.1' });

    expect(prisma.user.create).toHaveBeenCalledWith(expect.objectContaining({
      data: expect.objectContaining({
        email: expect.stringMatching(/^guest-.+@guest\.wayo\.local$/),
        preferredLanguage: 'ko',
        identityProfile: { create: {} },
      }),
    }));
    expect(prisma.refreshSession.create).toHaveBeenCalledWith(expect.objectContaining({
      data: expect.objectContaining({ userId: '74d52fe2-2ee4-48a9-8b67-fb20c5d45058' }),
    }));
    expect(result).toEqual(expect.objectContaining({ accessToken: 'access-token', refreshToken: 'refresh-token' }));
  });
});
