import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '@prismaservice/prisma.service';
import { SignupInput } from '@modules/auth/dto/signup.input';
import { LoginInput } from '@modules/auth/dto/login.input';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
    ) {}

    async signup(input: SignupInput) {
        const hashedPassword = await bcrypt.hash(input.password, 10);

        const user = await this.prisma.user.create({
            data: {
                email: input.email,
                password: hashedPassword,
                firstName: input?.firstName,
                lastName: input?.lastName,
                birthday: input?.birthday,
            },
        });

        return {
            token: this.signToken(user.id),
            user,
        };
    }


    async login(input: LoginInput) {
        const user = await this.prisma.user.findUnique({ where: { email: input.email } });
        if (!user) throw new UnauthorizedException('Invalid credentials');

        const passwordValid = await bcrypt.compare(input.password, user.password);
        if (!passwordValid) throw new UnauthorizedException('Invalid credentials');

        return {
            token: this.signToken(user.id),
            user,
        };
    }

    signToken(userId: number) {
        return this.jwtService.sign({ sub: userId });
    }
}
