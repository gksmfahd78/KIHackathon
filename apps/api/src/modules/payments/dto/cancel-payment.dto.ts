import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Length, Max, Min } from 'class-validator';

export class CancelPaymentDto {
  @ApiProperty({ example: 'Customer request' })
  @IsString()
  @Length(2, 200)
  reason: string;

  @ApiPropertyOptional({ description: 'Omit for a full cancellation' })
  @IsOptional()
  @IsInt()
  @Min(100)
  @Max(100_000_000)
  amount?: number;
}
