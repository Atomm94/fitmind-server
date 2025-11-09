import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@prismaservice/prisma.service';
import { CreateHabitInput } from './dto/create-habit.input';
import { UpdateHabitInput } from './dto/update-habit.input';
import { TrackProgressInput } from './dto/track-progress.input';

@Injectable()
export class HabitsService {
    constructor(private prisma: PrismaService) {}

    async create(input: CreateHabitInput) {
        return this.prisma.habit.create({
            data: {
                name: input.name,
                description: input.description,
                userId: input.userId,
            },
        });
    }

    async findAllByUser(userId: number) {
        return this.prisma.habit.findMany({
            where: { userId },
            include: { progress: true },
        });
    }

    async update(input: UpdateHabitInput) {
        const habit = await this.prisma.habit.findUnique({ where: { id: input.id } });
        if (!habit) throw new NotFoundException('Habit not found');

        return this.prisma.habit.update({
            where: { id: input.id },
            data: {
                name: input.name,
                description: input.description,
            },
        });
    }

    async trackProgress(input: TrackProgressInput) {
        return this.prisma.progress.upsert({
            where: {
                habitId_date: {
                    habitId: input.habitId,
                    date: new Date(input.date),
                },
            },
            update: { completed: input.completed },
            create: {
                habitId: input.habitId,
                date: new Date(input.date),
                completed: input.completed,
            },
        });
    }
}
