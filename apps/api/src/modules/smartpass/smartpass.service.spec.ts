import { ConflictException } from '@nestjs/common';
import { SmartPassService } from './smartpass.service';

describe('SmartPassService', () => {
  const prisma = { smartPassLink: { upsert: jest.fn() } };
  const queue = { add: jest.fn() };
  const config = { getOrThrow: jest.fn(() => 'true') };
  const service = new SmartPassService(prisma as never, queue as never, config as never);

  beforeEach(() => jest.clearAllMocks());

  it('does not fake a successful link for a partnership-only provider', async () => {
    await expect(service.link('user-id', { providerCode: 'INCHEON_SMARTPASS' }))
      .rejects.toThrow(ConflictException);
    expect(prisma.smartPassLink.upsert).not.toHaveBeenCalled();
    expect(queue.add).not.toHaveBeenCalled();
  });
});
