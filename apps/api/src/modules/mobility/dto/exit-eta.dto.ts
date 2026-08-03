import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsString, Length } from 'class-validator';

export class ExitEtaDto {
  @ApiProperty({ example: 'ICN' })
  @IsString()
  @IsIn(['ICN', 'GMP'])
  airportCode: string;

  @ApiProperty({ example: 'T2' })
  @IsString()
  @Length(2, 4)
  terminal: string;

  @ApiProperty({ example: 'KE082' })
  @IsString()
  @Length(3, 10)
  flightNumber: string;
}
