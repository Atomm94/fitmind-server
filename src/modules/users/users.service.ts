import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@prismaservice/prisma.service';
import { UpdateUserInput } from './dto/update-user.input';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) {}

    async findAll() {
        return this.prisma.user.findMany();
    }

    async findOne(id: number) {
        const user = await this.prisma.user.findUnique({ where: { id } });
        if (!user) throw new NotFoundException(`User ${id} not found`);
        return user;
    }

    async update(input: UpdateUserInput) {
        return this.prisma.user.update({
            where: { id: input.id },
            data: {
                firstName: input?.firstName,
                lastName: input?.lastName,
                birthday: input?.birthday,
            },
        });
    }

    async remove(id: number) {
        return this.prisma.user.delete({ where: { id } });
    }
}
