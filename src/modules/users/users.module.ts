import { Module } from '@nestjs/common';
import { UsersService } from "@modules/users/users.service";
import { UsersResolver } from "@modules/users/users.resolver";
import { PrismaModule } from "@prismaservice/prisma.module";

@Module({
    imports: [PrismaModule],
    providers: [UsersService, UsersResolver],
    exports: [UsersService],
})

export class UsersModule {}
