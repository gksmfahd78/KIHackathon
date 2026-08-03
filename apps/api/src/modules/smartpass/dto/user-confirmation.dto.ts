import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean } from 'class-validator';

export class UserConfirmationDto {
  @ApiProperty({ description: 'The user completed confirmation in the external provider flow' })
  @IsBoolean()
  confirmed: boolean;
}
