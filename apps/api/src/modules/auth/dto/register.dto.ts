import { UserType } from '@prisma/client';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional, IsString, Length, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'alex@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ minLength: 8, example: 'wayo-demo-1234' })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiProperty({ example: 'Alex Rivera' })
  @IsString()
  @Length(2, 60)
  displayName: string;

  @ApiPropertyOptional({ enum: UserType, default: UserType.FOREIGN_INBOUND })
  @IsOptional()
  @IsEnum(UserType)
  userType?: UserType;

  @ApiPropertyOptional({ example: 'en' })
  @IsOptional()
  @IsString()
  @Length(2, 10)
  preferredLanguage?: string;
}
