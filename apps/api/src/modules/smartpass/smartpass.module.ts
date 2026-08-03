import { Module } from '@nestjs/common';
import { SmartPassController } from './smartpass.controller';
import { SmartPassService } from './smartpass.service';

@Module({ controllers: [SmartPassController], providers: [SmartPassService] })
export class SmartPassModule {}
