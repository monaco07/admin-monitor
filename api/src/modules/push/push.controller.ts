import {
    Body,
    Controller,
    Get,
    HttpCode,
    HttpStatus,
    Post,
    Req,
    UseGuards,
    UseInterceptors,
} from "@nestjs/common";
import { PushService } from "./push.service";
import { PushRequest, RegisterRequest } from "./push.dto";
import { CookieValidationInterceptor } from "../auth/cookieValidator.interceptor";
import { CookieRequest } from "../auth/dto/login.dto";
import { PushCreatorGuard } from "../auth/pushCreator.guard";

@Controller("push")
export class PushController {
    constructor(private pushService: PushService) {}

    @Post()
    @UseGuards(PushCreatorGuard)
    async createPush(
        @Req() req: any,
        @Body() pushRequest: PushRequest,
    ) {
        // Dienste und User dürfen PushUps erstellen:
        // abfragen ob ein User oder Dienst es aufruft:
        return await this.pushService.createPush(pushRequest, req.user, req.hostEntity);
    }

    @Get()
    @UseGuards(PushCreatorGuard)
    async getAllPush() {
        // VALIDATION request
        // Nur wenn Admin??
        return await this.pushService.getAllPush();
    }

    @Post("register")
    @UseInterceptors(CookieValidationInterceptor)

    // 200 weil auch nur updated sein kann
    @HttpCode(200)
    async register(
        @Req() req: CookieRequest,
        @Body() registerRequest: RegisterRequest,
    ) {
        await this.pushService.register(registerRequest, req.token.user);
        return;
        // nichts returnen weil info braucht nur BE
    }
}
