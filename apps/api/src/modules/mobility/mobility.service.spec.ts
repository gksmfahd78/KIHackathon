import { MobilityService } from './mobility.service';

describe('MobilityService', () => {
  const redis = {
    getJson: jest.fn(),
    setJson: jest.fn(),
  };
  const config = { getOrThrow: jest.fn(() => 'true') };
  const service = new MobilityService(redis as never, config as never);

  beforeEach(() => {
    jest.clearAllMocks();
    config.getOrThrow.mockReturnValue('true');
  });

  it('returns an explicitly labelled mock exit estimate and caches it', async () => {
    redis.getJson.mockResolvedValue(null);
    redis.setJson.mockResolvedValue(undefined);

    const result = await service.exitEta({ airportCode: 'ICN', terminal: 'T2', flightNumber: 'KE082' });

    expect(result).toEqual(expect.objectContaining({
      minutesToExit: 27,
      integrationStatus: 'MOCK_ONLY',
    }));
    expect(redis.setJson).toHaveBeenCalledWith(expect.stringContaining('KE082'), expect.any(Object), 60);
  });

  it('returns the cached estimate without recalculating', async () => {
    redis.getJson.mockResolvedValue({ minutesToExit: 31 });

    const result = await service.exitEta({ airportCode: 'ICN', terminal: 'T2', flightNumber: 'KE082' });

    expect(result).toEqual({ minutesToExit: 31, cached: true });
    expect(redis.setJson).not.toHaveBeenCalled();
  });

  it('rejects scenario responses when scenario mode is disabled', () => {
    config.getOrThrow.mockReturnValue('false');

    expect(() => service.paymentGuide()).toThrow('requires an external provider integration');
  });
});
