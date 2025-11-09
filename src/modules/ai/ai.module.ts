import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { AiClient } from './ai.client';
import { HttpModule } from '@nestjs/axios';

@Module({
    imports: [HttpModule],
    providers: [AiService, AiClient],
    exports: [AiService],
})
export class AiModule {}
