import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class ConfirmPaymentDto {
  @ApiProperty()
  @IsUUID()
  paymentId: string;
}
