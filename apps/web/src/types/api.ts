export type UserType = 'KOREAN_DOMESTIC' | 'KOREAN_OUTBOUND' | 'FOREIGN_INBOUND' | 'FOREIGN_RESIDENT';
export type TripStatus = 'DRAFT' | 'UPCOMING' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
export type IntegrationStatus = 'PUBLIC_API' | 'PARTNERSHIP_REQUIRED' | 'CONTRACT_REQUIRED' | 'MOCK_ONLY' | 'NOT_CONFIRMED';

export interface IdentityProfile {
  passportVerified: boolean;
  residenceVerified: boolean;
  domesticVerified: boolean;
  faceConfirmed: boolean;
  verifiedAt: string | null;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  nationality: string | null;
  residenceCountry: string | null;
  userType: UserType;
  preferredLanguage: string;
  preferredCurrency: string;
  role: 'USER' | 'ADMIN';
  createdAt: string;
  identityProfile?: IdentityProfile;
}

export interface AuthResponse {
  user: UserProfile;
  accessToken: string;
  refreshToken: string;
  tokenType: 'Bearer';
  expiresIn: string;
}

export interface ItineraryItem {
  id: string;
  type: string;
  title: string;
  providerCode: string | null;
  startsAt: string;
  endsAt: string | null;
  details: Record<string, unknown> | null;
  integrationStatus: IntegrationStatus;
}

export interface Trip {
  id: string;
  title: string;
  destinationCountry: string;
  destinationCity: string;
  purpose: string;
  startDate: string;
  endDate: string;
  status: TripStatus;
  participantCount: number;
  itineraryItems?: ItineraryItem[];
  _count?: { itineraryItems: number; participants: number };
}

export interface IntegrationMetadata {
  provider: string;
  integrationStatus: IntegrationStatus;
  observedAt: string;
}

export interface ExitEta extends IntegrationMetadata {
  airportCode: string;
  terminal: string;
  flightNumber: string;
  minutesToExit: number;
  confidence: number;
  stages: Array<{ code: string; status: string; minutes: number; detail?: string }>;
  cached?: boolean;
}

export interface RouteOption {
  id: string;
  mode: 'TRAIN' | 'BUS' | 'TAXI';
  durationMinutes: number;
  fareKrw: number;
  transfers: number;
  successProbability: number;
}

export interface RouteResult extends IntegrationMetadata {
  recommendedRouteId: string;
  routes: RouteOption[];
}

export interface SmartPassStatus {
  readyCount: number;
  totalCount: number;
  checks: Array<{ code: string; label: string; ready: boolean }>;
  links: Array<{ id: string; providerCode: string; linkedAt: string | null; integrationStatus: IntegrationStatus }>;
  integrationStatus: IntegrationStatus;
}

export interface SmartPassProvider {
  code: string;
  name: string;
  integrationStatus: IntegrationStatus;
  linkMode: string;
}

export interface PaymentGuide extends IntegrationMetadata {
  country: string;
  transitCard: { name: string; cashTopUpRecommended: boolean; mobileAvailability: string };
  foreignCards: { acceptance: string; smallVendorsMayRequireCash: boolean };
}
