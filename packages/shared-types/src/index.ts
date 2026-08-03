export type UserType =
  | 'KOREAN_DOMESTIC'
  | 'KOREAN_OUTBOUND'
  | 'FOREIGN_INBOUND'
  | 'FOREIGN_RESIDENT';

export type IntegrationStatus =
  | 'PUBLIC_API'
  | 'PARTNERSHIP_REQUIRED'
  | 'CONTRACT_REQUIRED'
  | 'MOCK_ONLY'
  | 'NOT_CONFIRMED';
