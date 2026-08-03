import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { integrationMetadata } from '../../common/integrations/integration-metadata';
import { assertScenarioEnabled } from '../../common/scenarios/scenario-mode';
import { RedisService } from '../../redis/redis.service';
import { ExitEtaDto } from './dto/exit-eta.dto';
import { RoutesDto } from './dto/routes.dto';
import { TransferProbabilityDto } from './dto/transfer-probability.dto';
import { MOBILITY_SCENARIO } from './mobility.scenario';

@Injectable()
export class MobilityService {
  constructor(private readonly redis: RedisService, private readonly config: ConfigService) {}

  async exitEta(dto: ExitEtaDto) {
    assertScenarioEnabled(this.config, 'Exit ETA');
    const cacheKey = `mobility:exit-eta:${dto.airportCode}:${dto.terminal}:${dto.flightNumber}`;
    const cached = await this.redis.getJson<Record<string, unknown>>(cacheKey);
    if (cached) return { ...cached, cached: true };

    const result = {
      airportCode: dto.airportCode,
      terminal: dto.terminal,
      flightNumber: dto.flightNumber.toUpperCase(),
      ...MOBILITY_SCENARIO.exitEta,
      ...integrationMetadata(MOBILITY_SCENARIO.providerCode),
    };
    await this.redis.setJson(cacheKey, result, 60);
    return result;
  }

  routes(dto: RoutesDto) {
    assertScenarioEnabled(this.config, 'Route comparison');
    return {
      query: dto,
      recommendedRouteId: MOBILITY_SCENARIO.routes.recommendedRouteId,
      routes: MOBILITY_SCENARIO.routes.options,
      ...integrationMetadata(MOBILITY_SCENARIO.providerCode),
    };
  }

  transferProbability(dto: TransferProbabilityDto) {
    assertScenarioEnabled(this.config, 'Transfer probability');
    const scenario = MOBILITY_SCENARIO.transferProbability;
    const probability = Math.max(scenario.minimum, Math.min(scenario.maximum, scenario.base + dto.transferMinutes * scenario.gainPerMinute));
    return {
      ...dto,
      probability: Number(probability.toFixed(2)),
      recommended: probability >= scenario.recommendedThreshold,
      ...integrationMetadata(MOBILITY_SCENARIO.providerCode),
    };
  }

  trainStatus(trainNumber: string) {
    assertScenarioEnabled(this.config, 'Train status');
    return {
      trainNumber: trainNumber.toUpperCase(),
      status: MOBILITY_SCENARIO.train.status,
      delayMinutes: MOBILITY_SCENARIO.train.delayMinutes,
      platform: MOBILITY_SCENARIO.train.platform,
      ...integrationMetadata(MOBILITY_SCENARIO.train.providerCode),
    };
  }

  paymentGuide() {
    assertScenarioEnabled(this.config, 'Payment guidance');
    return {
      country: MOBILITY_SCENARIO.paymentGuide.country,
      transitCard: MOBILITY_SCENARIO.paymentGuide.transitCard,
      foreignCards: MOBILITY_SCENARIO.paymentGuide.foreignCards,
      ...integrationMetadata(MOBILITY_SCENARIO.paymentGuide.providerCode),
    };
  }
}
