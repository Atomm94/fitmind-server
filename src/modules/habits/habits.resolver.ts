import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { HabitsService } from './habits.service';
import { CreateHabitInput } from './dto/create-habit.input';
import { UpdateHabitInput } from './dto/update-habit.input';
import { TrackProgressInput } from './dto/track-progress.input';

@Resolver()
export class HabitsResolver {
    constructor(private habitsService: HabitsService) {}

    @Mutation(() => Boolean)
    async createHabit(@Args('input') input: CreateHabitInput) {
        await this.habitsService.create(input);
        return true;
    }

    @Query(() => [String])
    async userHabits(@Args('userId', { type: () => Int }) userId: number) {
        const habits = await this.habitsService.findAllByUser(userId);
        return habits.map(h => h.name);
    }

    @Mutation(() => Boolean)
    async updateHabit(@Args('input') input: UpdateHabitInput) {
        await this.habitsService.update(input);
        return true;
    }

    @Mutation(() => Boolean)
    async trackProgress(@Args('input') input: TrackProgressInput) {
        await this.habitsService.trackProgress(input);
        return true;
    }
}
