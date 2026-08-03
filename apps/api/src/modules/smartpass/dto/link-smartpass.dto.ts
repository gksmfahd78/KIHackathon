import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsString } from 'class-validator';
import { SMARTPASS_PROVIDER_CODES } from '../smartpass.providers';

export class LinkSmartPassDto {
  @ApiProperty({ enum: SMARTPASS_PROVIDER_CODES })
  @IsString()
  @IsIn(SMARTPASS_PROVIDER_CODES)
  providerCode: string;
}
