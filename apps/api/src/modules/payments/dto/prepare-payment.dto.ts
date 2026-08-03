import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, IsUUID, Length, Max, Min } from 'class-validator';

export class PreparePaymentDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  orderId?: string;

  @ApiProperty({ example: 11000, description: 'Amount in the currency minor unit' })
  @IsInt()
  @Min(100)
  @Max(100_000_000)
  amount: number;

  @ApiProperty({ example: 'KRW' })
  @IsString()
  @Length(3, 3)
  currency: string;
}
