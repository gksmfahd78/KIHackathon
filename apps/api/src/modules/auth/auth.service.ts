import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Prisma, User } from '@prisma/client';
import * as argon2 from 'argon2';
import { randomUUID } from 'crypto';
import { parseDurationToMs } from '../../config/duration';
import { PrismaService } from '../../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

interface SessionContext {
  ipAddress?: string;
  userAgent?: string;
}

interface RefreshPayload {
  sub: string;
  sid: string;
  type: 'refresh';
}

const publicUserSelect = {
  id: true,
  email: true,
  displayName: true,
  nationality: true,
  residenceCountry: true,
  userType: true,
  preferredLanguage: true,
  preferredCurrency: true,
  role: true,
  createdAt: true,
} satisfies Prisma.UserSelect;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async register(dto: RegisterDto, context: SessionContext) {
    try {
      const passwordHash = await argon2.hash(dto.password, { type: argon2.argon2id });
      const user = await this.prisma.user.create({
        data: {
          email: dto.email.toLowerCase(),
          passwordHash,
          displayName: dto.displayName,
          userType: dto.userType,
          preferredLanguage: dto.preferredLanguage,
          identityProfile: { create: {} },
        },
        select: publicUserSelect,
      });
      return { user, ...(await this.issueTokens(user, context)) };
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException('Email is already registered');
      }
      throw error;
    }
  }

  async login(dto: LoginDto, context: SessionContext) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email.toLowerCase() } });
    if (!user || !(await argon2.verify(user.passwordHash, dto.password))) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const { passwordHash: _, ...publicUser } = user;
    return { user: publicUser, ...(await this.issueTokens(user, context)) };
  }

  async guest(preferredLanguage: string | undefined, context: SessionContext) {
    const guestId = randomUUID();
    const user = await this.prisma.user.create({
      data: {
        email: `guest-${guestId}@guest.wayo.local`,
        passwordHash: await argon2.hash(randomUUID(), { type: argon2.argon2id }),
        displayName: 'Guest traveler',
        preferredLanguage: preferredLanguage ?? 'ko',
        identityProfile: { create: {} },
      },
      select: publicUserSelect,
    });
    return { user, ...(await this.issueTokens(user, context)) };
  }

  async refresh(refreshToken: string, context: SessionContext) {
    const payload = await this.verifyRefreshToken(refreshToken);
    const session = await this.prisma.refreshSession.findUnique({ where: { id: payload.sid } });

    if (!session || session.userId !== payload.sub || session.expiresAt <= new Date()) {
      throw new UnauthorizedException('Refresh session expired');
    }
    if (session.revokedAt) {
      await this.prisma.refreshSession.updateMany({
        where: { userId: payload.sub, revokedAt: null },
        data: { revokedAt: new Date() },
      });
      throw new UnauthorizedException('Refresh token reuse detected');
    }
    if (!(await argon2.verify(session.tokenHash, refreshToken))) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const claimed = await this.prisma.refreshSession.updateMany({
      where: {
        id: session.id,
        userId: payload.sub,
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      data: { revokedAt: new Date() },
    });
    if (claimed.count !== 1) {
      await this.prisma.refreshSession.updateMany({
        where: { userId: payload.sub, revokedAt: null },
        data: { revokedAt: new Date() },
      });
      throw new UnauthorizedException('Refresh token reuse detected');
    }

    const user = await this.prisma.user.findUniqueOrThrow({ where: { id: payload.sub } });
    return this.issueTokens(user, context);
  }

  async logout(userId: string, refreshToken?: string) {
    if (!refreshToken) {
      await this.prisma.refreshSession.updateMany({ where: { userId, revokedAt: null }, data: { revokedAt: new Date() } });
      return { success: true, revoked: 'all' };
    }

    try {
      const payload = await this.verifyRefreshToken(refreshToken);
      if (payload.sub === userId) {
        await this.prisma.refreshSession.updateMany({
          where: { id: payload.sid, userId, revokedAt: null },
          data: { revokedAt: new Date() },
        });
      }
    } catch {
      // Logout stays idempotent even when the supplied refresh token is already invalid.
    }
    return { success: true, revoked: 'current' };
  }

  private async issueTokens(user: Pick<User, 'id' | 'email' | 'role' | 'userType'>, context: SessionContext) {
    const sessionId = randomUUID();
    const accessSecret = this.config.getOrThrow<string>('JWT_ACCESS_SECRET');
    const refreshSecret = this.config.getOrThrow<string>('JWT_REFRESH_SECRET');
    const accessExpiresIn = this.config.getOrThrow<string>('JWT_ACCESS_EXPIRES_IN');
    const refreshExpiresIn = this.config.getOrThrow<string>('JWT_REFRESH_EXPIRES_IN');
    const accessTtlMs = parseDurationToMs(accessExpiresIn);
    const refreshTtlMs = parseDurationToMs(refreshExpiresIn);

    const accessToken = await this.jwt.signAsync(
      { sub: user.id, email: user.email, role: user.role, userType: user.userType, type: 'access' },
      { secret: accessSecret, expiresIn: Math.floor(accessTtlMs / 1_000) },
    );
    const refreshToken = await this.jwt.signAsync(
      { sub: user.id, sid: sessionId, type: 'refresh' },
      { secret: refreshSecret, expiresIn: Math.floor(refreshTtlMs / 1_000) },
    );

    await this.prisma.refreshSession.create({
      data: {
        id: sessionId,
        userId: user.id,
        tokenHash: await argon2.hash(refreshToken, { type: argon2.argon2id }),
        ipAddress: context.ipAddress,
        userAgent: context.userAgent,
        expiresAt: new Date(Date.now() + refreshTtlMs),
      },
    });

    return { accessToken, refreshToken, tokenType: 'Bearer', expiresIn: accessExpiresIn };
  }

  private async verifyRefreshToken(token: string) {
    try {
      const payload = await this.jwt.verifyAsync<RefreshPayload>(token, {
        secret: this.config.getOrThrow<string>('JWT_REFRESH_SECRET'),
      });
      if (payload.type !== 'refresh') throw new Error('Invalid token type');
      return payload;
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }
}
