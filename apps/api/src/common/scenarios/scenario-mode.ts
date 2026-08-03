import { ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export function assertScenarioEnabled(config: ConfigService, feature: string) {
  if (config.getOrThrow<string>('SCENARIO_DATA_ENABLED') !== 'true') {
    throw new ServiceUnavailableException(`${feature} requires an external provider integration`);
  }
}
