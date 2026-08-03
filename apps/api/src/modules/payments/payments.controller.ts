import { Body, Controller, Param, ParseUUIDPipe, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiHeader, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { IdempotencyKey } from '../../common/decorators/idempotency-key.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AuthUser } from '../../common/interfaces/auth-user.interface';
import { CancelPaymentDto } from './dto/cancel-payment.dto';
import { ConfirmPaymentDto } from './dto/confirm-payment.dto';
import { PreparePaymentDto } from './dto/prepare-payment.dto';
import { PaymentsService } from './payments.service';

@ApiTags('payments')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('prepare')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiHeader({ name: 'Idempotency-Key', required: true })
  @ApiOperation({ summary: 'Validate and prepare an internal payment state' })
  prepare(@CurrentUser() user: AuthUser, @IdempotencyKey() key: string, @Body() dto: PreparePaymentDto) {
    return this.paymentsService.prepare(user.id, key, dto);
  }

  @Post('confirm')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiHeader({ name: 'Idempotency-Key', required: true })
  @ApiOperation({ summary: 'Exercise the internal payment confirmation transition' })
  confirm(@CurrentUser() user: AuthUser, @IdempotencyKey() key: string, @Body() dto: ConfirmPaymentDto) {
    return this.paymentsService.confirm(user.id, key, dto);
  }

  @Post(':paymentId/cancel')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiHeader({ name: 'Idempotency-Key', required: true })
  @ApiOperation({ summary: 'Fully or partially cancel a payment' })
  cancel(
    @CurrentUser() user: AuthUser,
    @Param('paymentId', ParseUUIDPipe) paymentId: string,
    @IdempotencyKey() key: string,
    @Body() dto: CancelPaymentDto,
  ) {
    return this.paymentsService.cancel(user.id, paymentId, key, dto);
  }
}
