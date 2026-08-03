import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString, Max, Min } from 'class-validator';

export class TransferProbabilityDto {
  @ApiProperty({ example: 'AREX-EXPRESS' })
  @IsString()
  inboundService: string;

  @ApiProperty({ example: 'SEOUL-LINE-4' })
  @IsString()
  outboundService: string;

  @ApiProperty({ example: 12, minimum: 1, maximum: 120 })
  @IsInt()
  @Min(1)
  @Max(120)
  transferMinutes: number;
}
