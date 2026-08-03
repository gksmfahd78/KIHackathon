import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsJWT, IsOptional } from 'class-validator';

export class LogoutDto {
  @ApiPropertyOptional({ description: 'Omit to revoke every active session for the user' })
  @IsOptional()
  @IsJWT()
  refreshToken?: string;
}
