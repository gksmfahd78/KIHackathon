export const queryKeys = {
  me: ['me'] as const,
  trips: ['trips'] as const,
  trip: (tripId: string) => ['trips', tripId] as const,
  smartPass: ['smartpass', 'status'] as const,
  smartPassProviders: ['smartpass', 'providers'] as const,
  exitEta: (airportCode: string, terminal: string, flightNumber: string) => ['mobility', 'exit-eta', airportCode, terminal, flightNumber] as const,
  routes: (destination: string) => ['mobility', 'routes', destination] as const,
  paymentGuide: ['mobility', 'payment-guide'] as const,
};
