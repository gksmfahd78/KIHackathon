import { create } from 'zustand';
import type { UserType } from '../types/api';

export type TripPurpose = 'Tourism' | 'Business' | 'Family visit';

export interface TripDraft {
  userType: UserType;
  destinationCity: string;
  destinationCountry: string;
  purpose: TripPurpose;
  participantCount: number;
  startDate: string;
  endDate: string;
}

interface TripDraftState extends TripDraft {
  update: (value: Partial<TripDraft>) => void;
  reset: () => void;
}

const initialDraft: TripDraft = {
  userType: 'FOREIGN_INBOUND',
  destinationCity: '',
  destinationCountry: '',
  purpose: 'Tourism',
  participantCount: 1,
  startDate: '',
  endDate: '',
};

export const useTripDraftStore = create<TripDraftState>((set) => ({
  ...initialDraft,
  update: (value) => set(value),
  reset: () => set(initialDraft),
}));
