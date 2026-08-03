import { IntegrationStatus } from '@prisma/client';

export interface IntegrationMetadata {
  provider: string;
  integrationStatus: IntegrationStatus;
  observedAt: string;
}

export function integrationMetadata(
  provider: string,
  integrationStatus: IntegrationStatus = IntegrationStatus.MOCK_ONLY,
): IntegrationMetadata {
  return {
    provider,
    integrationStatus,
    observedAt: new Date().toISOString(),
  };
}
