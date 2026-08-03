import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsInt, IsOptional, IsString, Length, Max, Min } from 'class-validator';

export class CreateTripDto {
  @ApiPropertyOptional({ example: 'First Seoul Trip' })
  @IsOptional()
  @IsString()
  @Length(2, 100)
  title?: string;

  @ApiProperty({ example: 'South Korea' })
  @IsString()
  @Length(2, 80)
  destinationCountry: string;

  @ApiProperty({ example: 'Seoul' })
  @IsString()
  @Length(2, 80)
  destinationCity: string;

  @ApiProperty({ example: 'Tourism' })
  @IsString()
  @Length(2, 40)
  purpose: string;

  @ApiProperty({ example: '2026-08-03' })
  @IsDateString()
  startDate: string;

  @ApiProperty({ example: '2026-08-09' })
  @IsDateString()
  endDate: string;

  @ApiProperty({ minimum: 1, maximum: 20, default: 1 })
  @IsInt()
  @Min(1)
  @Max(20)
  participantCount: number;
}
