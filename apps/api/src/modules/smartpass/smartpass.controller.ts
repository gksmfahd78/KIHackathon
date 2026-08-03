import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AuthUser } from '../../common/interfaces/auth-user.interface';
import { LinkSmartPassDto } from './dto/link-smartpass.dto';
import { UserConfirmationDto } from './dto/user-confirmation.dto';
import { SmartPassService } from './smartpass.service';

@ApiTags('smartpass')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('smartpass')
export class SmartPassController {
  constructor(private readonly smartPassService: SmartPassService) {}

  @Get('providers')
  @ApiOperation({ summary: 'List SmartPass/airline providers and confirmed integration status' })
  providers() {
    return this.smartPassService.getProviders();
  }

  @Get('status')
  @ApiOperation({ summary: 'Get user SmartPass readiness checks' })
  status(@CurrentUser() user: AuthUser) {
    return this.smartPassService.getStatus(user.id);
  }

  @Post('link')
  @ApiOperation({ summary: 'Create or refresh an external SmartPass provider link' })
  link(@CurrentUser() user: AuthUser, @Body() dto: LinkSmartPassDto) {
    return this.smartPassService.link(user.id, dto);
  }

  @Post('user-confirmation')
  @ApiOperation({ summary: 'Record the user confirmation result without storing biometrics' })
  confirm(@CurrentUser() user: AuthUser, @Body() dto: UserConfirmationDto) {
    return this.smartPassService.confirmUser(user.id, dto.confirmed);
  }
}
