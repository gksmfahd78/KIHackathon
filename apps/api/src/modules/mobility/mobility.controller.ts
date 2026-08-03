import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ExitEtaDto } from './dto/exit-eta.dto';
import { RoutesDto } from './dto/routes.dto';
import { TransferProbabilityDto } from './dto/transfer-probability.dto';
import { MobilityService } from './mobility.service';

@ApiTags('mobility')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('mobility')
export class MobilityController {
  constructor(private readonly mobilityService: MobilityService) {}

  @Post('exit-eta')
  @ApiOperation({ summary: 'Estimate time from arrival to terminal exit using an explicit mock provider' })
  exitEta(@Body() dto: ExitEtaDto) {
    return this.mobilityService.exitEta(dto);
  }

  @Post('routes')
  @ApiOperation({ summary: 'Compare airport transfer routes' })
  routes(@Body() dto: RoutesDto) {
    return this.mobilityService.routes(dto);
  }

  @Post('transfer-probability')
  @ApiOperation({ summary: 'Estimate transfer success probability' })
  transferProbability(@Body() dto: TransferProbabilityDto) {
    return this.mobilityService.transferProbability(dto);
  }

  @Get('trains/:trainNumber/status')
  @ApiOperation({ summary: 'Get mock train status until a partner contract is available' })
  trainStatus(@Param('trainNumber') trainNumber: string) {
    return this.mobilityService.trainStatus(trainNumber);
  }

  @Get('payment-guide')
  @ApiOperation({ summary: 'Get Korea transit and card payment guidance' })
  paymentGuide() {
    return this.mobilityService.paymentGuide();
  }
}
