import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOperation({ summary: 'API liveness check' })
  check() {
    return {
      status: 'ok',
      service: 'wayo-api',
      timestamp: new Date().toISOString(),
    };
  }
}
