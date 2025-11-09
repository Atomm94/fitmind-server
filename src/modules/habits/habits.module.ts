import { Module } from '@nestjs/common';
import { HabitsService } from './habits.service';
import { HabitsResolver } from './habits.resolver';
import { PrismaModule } from '@prismaservice/prisma.module';

@Module({
    imports: [PrismaModule],
    providers: [HabitsService, HabitsResolver],
})
export class HabitsModule {}
