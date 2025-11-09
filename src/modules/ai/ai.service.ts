import { Injectable, Inject } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import type { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { firstValueFrom } from 'rxjs';
import { RecommendInput } from './dto/recommend.input';

@Injectable()
export class AiService {
    constructor(
        private readonly http: HttpService,
        @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    ) {}

    private readonly AI_URL = process.env.AI_SERVICE_URL || 'http://ai-service:8081/recommend';

    async getRecommendations(input: RecommendInput) {
        const cacheKey = `ai:recommendations:${input.userId}`;
        const cached = await this.cacheManager.get(cacheKey);

        if (cached) {
            console.log('✅ Returning cached AI recommendations');
            return cached;
        }

        const { data } = await firstValueFrom(
            this.http.post(this.AI_URL, {
                user_id: input.userId,
                habits: input.habits,
                progress_score: input.progressScore,
                mood: input.mood,
            }),
        );

        // Cache for 1 hour
        await this.cacheManager.set(cacheKey, data.recommendations, 3600);
        return data.recommendations;
    }
}
