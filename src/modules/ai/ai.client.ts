import { Resolver, Query, Args } from '@nestjs/graphql';
import { AiService } from './ai.service';
import { RecommendInput } from './dto/recommend.input';
import { HttpModule } from '@nestjs/axios';

@Resolver()
export class AiClient {
    constructor(private aiService: AiService) {}

    @Query(() => [String])
    async recommendHabits(@Args('input') input: RecommendInput) {
        return this.aiService.getRecommendations(input);
    }
}
