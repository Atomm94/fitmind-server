import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthResolver } from './auth.resolver';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';
import { PrismaModule } from '@prismaservice/prisma.module';
import {ConfigModule, ConfigType} from "@nestjs/config";
import appConfig from "../../config/app.config";

@Module({
    imports: [
        PrismaModule,
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [appConfig.KEY],
            useFactory: (appConfiguration: ConfigType<typeof appConfig>) => ({
                secret: appConfiguration.jwtSecret,
                signOptions: { expiresIn: appConfiguration.jwtExpiresIn as any },
            }),
        }),
    ],
    providers: [AuthService, AuthResolver, JwtStrategy],
    exports: [AuthService],
})
export class AuthModule {}
