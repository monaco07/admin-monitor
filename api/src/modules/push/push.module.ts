import { Module } from '@nestjs/common';
import { PushController } from './push.controller';
import { PushService } from './push.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Push } from '../../entity/push.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  controllers: [PushController],
  providers: [PushService],
    imports: [TypeOrmModule.forFeature([Push]), AuthModule]
})
export class PushModule {
}
