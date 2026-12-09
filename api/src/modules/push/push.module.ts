import { Module } from '@nestjs/common';
import { PushController } from './push.controller';
import { PushService } from './push.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Push } from '../../entity/push.entity';
import { AuthModule } from '../auth/auth.module';
import { FcmDevice } from '../../entity/fcm-device.entity';
import { FirebaseService } from './firebase.service';

@Module({
  controllers: [PushController],
  providers: [PushService, FirebaseService],
    imports: [TypeOrmModule.forFeature([Push, FcmDevice]), AuthModule]
})
export class PushModule {
}
