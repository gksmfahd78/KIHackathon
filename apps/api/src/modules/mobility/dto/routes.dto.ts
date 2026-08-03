import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsOptional, IsString, Length } from 'class-validator';

export class RoutesDto {
  @ApiProperty({ example: 'Incheon Airport Terminal 2' })
  @IsString()
  @Length(2, 120)
  origin: string;

  @ApiProperty({ example: 'Myeongdong Hotel' })
  @IsString()
  @Length(2, 120)
  destination: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  departureTime?: string;
}
