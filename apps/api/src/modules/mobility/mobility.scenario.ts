export const MOBILITY_SCENARIO = {
  providerCode: 'WAYO_MOBILITY_SCENARIO',
  exitEta: {
    minutesToExit: 27,
    confidence: 0.78,
    stages: [
      { code: 'IMMIGRATION', status: 'COMPLETED', minutes: 0 },
      { code: 'BAGGAGE_CLAIM', status: 'IN_PROGRESS', minutes: 14, detail: 'Belt 4' },
      { code: 'CUSTOMS_EXIT', status: 'PENDING', minutes: 13 },
    ],
  },
  routes: {
    recommendedRouteId: 'arex-express',
    options: [
      { id: 'arex-express', mode: 'TRAIN', durationMinutes: 58, fareKrw: 11_000, transfers: 1, successProbability: 0.94 },
      { id: 'airport-bus', mode: 'BUS', durationMinutes: 72, fareKrw: 17_000, transfers: 0, successProbability: 0.89 },
      { id: 'taxi', mode: 'TAXI', durationMinutes: 48, fareKrw: 72_000, transfers: 0, successProbability: 0.84 },
    ],
  },
  transferProbability: {
    minimum: 0.15,
    maximum: 0.98,
    base: 0.48,
    gainPerMinute: 0.035,
    recommendedThreshold: 0.75,
  },
  train: {
    providerCode: 'KORAIL_SCENARIO',
    status: 'ON_TIME',
    delayMinutes: 0,
    platform: '8',
  },
  paymentGuide: {
    providerCode: 'WAYO_SCENARIO_GUIDE',
    country: 'KR',
    transitCard: { name: 'T-money', cashTopUpRecommended: true, mobileAvailability: 'DEVICE_DEPENDENT' },
    foreignCards: { acceptance: 'COMMON', smallVendorsMayRequireCash: true },
  },
} as const;
