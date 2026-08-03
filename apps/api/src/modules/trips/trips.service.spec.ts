import { BadRequestException, NotFoundException } from '@nestjs/common';
import { TripsService } from './trips.service';

describe('TripsService', () => {
  const prisma = {
    trip: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };
  const service = new TripsService(prisma as never);

  beforeEach(() => jest.clearAllMocks());

  it('rejects a trip whose end date is not after its start date', () => {
    expect(() => service.create('user-id', {
      destinationCountry: 'South Korea',
      destinationCity: 'Seoul',
      purpose: 'Tourism',
      startDate: '2026-08-09',
      endDate: '2026-08-03',
      participantCount: 2,
    })).toThrow(BadRequestException);
  });

  it('always scopes a single-trip lookup to the owner', async () => {
    prisma.trip.findFirst.mockResolvedValue(null);

    await expect(service.findOne('owner-id', 'trip-id')).rejects.toThrow(NotFoundException);
    expect(prisma.trip.findFirst).toHaveBeenCalledWith(expect.objectContaining({
      where: { id: 'trip-id', ownerId: 'owner-id' },
    }));
  });
});
