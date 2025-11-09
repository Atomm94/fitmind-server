import { Module } from '@nestjs/common';
import { ConfigModule } from "@nestjs/config";
import appConfig from "./config/app.config";
import { GraphQLModule } from "@nestjs/graphql";
import { join } from 'path';
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import {AuthModule} from "@modules/auth/auth.module";
import {PrismaModule} from "@prismaservice/prisma.module";
import {HabitsModule} from "@modules/habits/habits.module";
import {ProgressModule} from "@modules/progress/progress.module";
import {CacheModule} from "@nestjs/cache-manager";
import * as redisStore from 'cache-manager-ioredis';
import { AiModule } from "@modules/ai/ai.module";

@Module({
  imports: [
      ConfigModule.forRoot({
          isGlobal: true,
          load: [appConfig],
      }),
      GraphQLModule.forRoot<ApolloDriverConfig>({
          driver: ApolloDriver,
          autoSchemaFile: join(process.cwd(), 'graphql/schema.gql'),
          sortSchema: true,
          playground: true,
      }),
      CacheModule.registerAsync({
          isGlobal: true,
          useFactory: async () => ({
              store: redisStore,
              host: process.env.REDIS_HOST || 'localhost',
              port: Number(process.env.REDIS_PORT) || 6379,
              ttl: 3600,
          }),
      }),
      AuthModule,
      PrismaModule,
      HabitsModule,
      ProgressModule,
      AiModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
