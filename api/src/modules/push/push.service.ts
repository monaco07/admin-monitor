import { Injectable } from '@nestjs/common';
import { PushRequest } from './push.dto';
import { PushStatus } from '../../entity/push.entity';

@Injectable()
export class PushService {
    mockData(): PushRequest[] {
        return [
            {
                service: "FCB",
                description: "geädert",
                status: PushStatus.HIGH
            }
        ]
    }
}
