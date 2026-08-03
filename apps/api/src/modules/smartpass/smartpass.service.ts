import { ConflictException, Injectable } from '@nestjs/common';
import { IntegrationStatus } from '@prisma/client';
import { randomUUID } from 'crypto';
import { ConfigService } from '@nestjs/config';
import { assertScenarioEnabled } from '../../common/scenarios/scenario-mode';
import { PrismaService } from '../../prisma/prisma.service';
import { QueueService } from '../../queues/queue.service';
import { LinkSmartPassDto } from './dto/link-smartpass.dto';
import { SMARTPASS_PROVIDERS } from './smartpass.providers';

@Injectable()
export class SmartPassService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly queue: QueueService,
    private readonly config: ConfigService,
  ) {}

  getProviders() {
    return { providers: SMARTPASS_PROVIDERS, biometricDataStoredByWayo: false };
  }

  async getStatus(userId: string) {
    const [identity, links] = await Promise.all([
      this.prisma.identityProfile.findUnique({ where: { userId } }),
      this.prisma.smartPassLink.findMany({ where: { userId } }),
    ]);
    const linkedAirline = links.some((link) => Boolean(link.linkedAt));
    const checks = [
      { code: 'PASSPORT', label: 'Passport verified', ready: identity?.passportVerified ?? false },
      { code: 'FACE_CONFIRMATION', label: 'Facial confirmation', ready: identity?.faceConfirmed ?? false },
      { code: 'AIRLINE_LINK', label: 'Partner airline link', ready: linkedAirline },
    ];
    return {
      readyCount: checks.filter((check) => check.ready).length,
      totalCount: checks.length,
      checks,
      links,
      integrationStatus: IntegrationStatus.MOCK_ONLY,
    };
  }

  async link(userId: string, dto: LinkSmartPassDto) {
    const provider = SMARTPASS_PROVIDERS.find((item) => item.code === dto.providerCode)!;
    if (provider.integrationStatus !== IntegrationStatus.MOCK_ONLY) {
      throw new ConflictException(`${provider.name} cannot be linked until the external integration is available`);
    }
    assertScenarioEnabled(this.config, 'SmartPass linking');
    const link = await this.prisma.smartPassLink.upsert({
      where: { userId_providerCode: { userId, providerCode: dto.providerCode } },
      update: { linkedAt: new Date(), externalReference: `mock_${randomUUID()}` },
      create: {
        userId,
        providerCode: dto.providerCode,
        linkedAt: new Date(),
        externalReference: `mock_${randomUUID()}`,
        integrationStatus: provider.integrationStatus,
      },
    });
    await this.queue.add('external-sync', 'smartpass.link.verify', { userId, provider: dto.providerCode });
    return { link, provider, warning: 'No biometric data is stored by Wayo.' };
  }

  async confirmUser(userId: string, confirmed: boolean) {
    assertScenarioEnabled(this.config, 'SmartPass user confirmation');
    const profile = await this.prisma.identityProfile.upsert({
      where: { userId },
      update: { faceConfirmed: confirmed, verifiedAt: confirmed ? new Date() : null },
      create: { userId, faceConfirmed: confirmed, verifiedAt: confirmed ? new Date() : null },
    });
    return { confirmed: profile.faceConfirmed, integrationStatus: IntegrationStatus.MOCK_ONLY };
  }
}
