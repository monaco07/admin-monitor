import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { InputModule } from "./modules/input/input.module";
import { AuthModule } from "./modules/auth/auth.module";
import { AuthService } from "./modules/auth/auth.service";
import { HostModule } from "./modules/host/host.module";
import { PushModule } from "./modules/push/push.module";

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        TypeOrmModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                type: "better-sqlite3",
                database: configService.getOrThrow<string>("DB_PATH"),
                synchronize: configService.get("NODE_ENV") === "development", // sync true wen dev, ansonsten false 
                autoLoadEntities: true,
                entities: [__dirname + "/**/*.entity{.ts,.js}"],
                migrations: [__dirname + "/db/migrations/**/*{.js,.ts}"],
                migrationsRun: true, // automatisches Laden der Migrations
            }),
        }),
        InputModule,
        AuthModule,
        HostModule,
        PushModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
