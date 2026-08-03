import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdatePreferencesDto } from './dto/update-preferences.dto';
import { UpdateUserDto } from './dto/update-user.dto';

const userProfileSelect = {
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
  identityProfile: {
    select: {
      passportVerified: true,
      residenceVerified: true,
      domesticVerified: true,
      faceConfirmed: true,
      verifiedAt: true,
    },
  },
} satisfies Prisma.UserSelect;

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  getMe(userId: string) {
    return this.prisma.user.findUniqueOrThrow({ where: { id: userId }, select: userProfileSelect });
  }

  updateMe(userId: string, dto: UpdateUserDto) {
    return this.prisma.user.update({ where: { id: userId }, data: dto, select: userProfileSelect });
  }

  updatePreferences(userId: string, dto: UpdatePreferencesDto) {
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        preferredLanguage: dto.preferredLanguage,
        preferredCurrency: dto.preferredCurrency?.toUpperCase(),
      },
      select: userProfileSelect,
    });
  }
}
