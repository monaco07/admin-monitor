import { Controller, Get } from '@nestjs/common';
import { PushService } from './push.service';

@Controller('push')
export class PushController {
    constructor(
        private pushService: PushService
    ){}
    @Get()
    async createHost(
        //@Body() dto: CreateHostDTO
    ){
        return await this.pushService.mockData()
    }
    
}
