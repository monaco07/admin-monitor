import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
} from "@nestjs/common";

import { AuthService } from "./auth.service";

@Injectable()
export class PushCreatorGuard implements CanActivate {
    constructor(
        private readonly authService: AuthService
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();

        // 1. Host authentication via Bearer token
        const authorization = request.headers.authorization;

        if (authorization) {
            const [type, token] = authorization.split(" ");

            if (type === "Bearer" && token) {
                const host = await this.authService.validateApiToken(token);

                if (host) {
                    request.hostEntity = host;
                    return true;

                }
            }
        }

        // 2. User authentication via session cookie
        const session = request.cookies?.session;

        if (session) {
            const sessionToken = await this.authService.validateCookie(session);

            if (sessionToken) {
                request.user = sessionToken.user;
                return true;
            }
        }

        throw new UnauthorizedException("Invalid credentials");
    }
}
