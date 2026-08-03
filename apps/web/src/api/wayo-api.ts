import { apiClient } from './client';
import type {
  AuthResponse,
  ExitEta,
  PaymentGuide,
  RouteResult,
  SmartPassProvider,
  SmartPassStatus,
  Trip,
  UserProfile,
  UserType,
} from '../types/api';
import type { TripDraft } from '../stores/trip-draft-store';

export const wayoApi = {
  async createGuest(preferredLanguage: string) {
    return (await apiClient.post<AuthResponse>('/auth/guest', { preferredLanguage })).data;
  },
  async logout(refreshToken: string | null) {
    return (await apiClient.post('/auth/logout', { refreshToken: refreshToken ?? undefined })).data;
  },
  async getMe() {
    return (await apiClient.get<UserProfile>('/users/me')).data;
  },
  async updateUser(value: { userType?: UserType; displayName?: string }) {
    return (await apiClient.patch<UserProfile>('/users/me', value)).data;
  },
  async updatePreferences(value: { preferredLanguage?: string; preferredCurrency?: string }) {
    return (await apiClient.patch<UserProfile>('/users/me/preferences', value)).data;
  },
  async getTrips() {
    return (await apiClient.get<Trip[]>('/trips')).data;
  },
  async getTrip(tripId: string) {
    return (await apiClient.get<Trip>(`/trips/${tripId}`)).data;
  },
  async createTrip(draft: TripDraft) {
    return (await apiClient.post<Trip>('/trips', {
      title: `${draft.destinationCity} Trip`,
      destinationCountry: draft.destinationCountry,
      destinationCity: draft.destinationCity,
      purpose: draft.purpose,
      startDate: draft.startDate,
      endDate: draft.endDate,
      participantCount: draft.participantCount,
    })).data;
  },
  async getSmartPassStatus() {
    return (await apiClient.get<SmartPassStatus>('/smartpass/status')).data;
  },
  async getSmartPassProviders() {
    return (await apiClient.get<{ providers: SmartPassProvider[] }>('/smartpass/providers')).data.providers;
  },
  async linkSmartPass(providerCode: string) {
    return (await apiClient.post('/smartpass/link', { providerCode })).data;
  },
  async confirmSmartPass() {
    return (await apiClient.post('/smartpass/user-confirmation', { confirmed: true })).data;
  },
  async getExitEta(request: { airportCode: string; terminal: string; flightNumber: string }) {
    return (await apiClient.post<ExitEta>('/mobility/exit-eta', request)).data;
  },
  async getRoutes(destination: string) {
    return (await apiClient.post<RouteResult>('/mobility/routes', {
      origin: 'Incheon Airport Terminal 2', destination,
    })).data;
  },
  async getPaymentGuide() {
    return (await apiClient.get<PaymentGuide>('/mobility/payment-guide')).data;
  },
};
