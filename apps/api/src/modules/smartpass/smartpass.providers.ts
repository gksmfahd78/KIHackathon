import { IntegrationStatus } from '@prisma/client';

export const SMARTPASS_PROVIDERS = [
  {
    code: 'INCHEON_SMARTPASS',
    name: 'Incheon Airport SmartPass',
    integrationStatus: IntegrationStatus.PARTNERSHIP_REQUIRED,
    linkMode: 'EXTERNAL_APP',
  },
  {
    code: 'KOREAN_AIR',
    name: 'Korean Air',
    integrationStatus: IntegrationStatus.MOCK_ONLY,
    linkMode: 'MOCK_REDIRECT',
  },
  {
    code: 'ASIANA_AIRLINES',
    name: 'Asiana Airlines',
    integrationStatus: IntegrationStatus.NOT_CONFIRMED,
    linkMode: 'UNAVAILABLE',
  },
] as const;

export const SMARTPASS_PROVIDER_CODES = SMARTPASS_PROVIDERS.map((provider) => provider.code);
