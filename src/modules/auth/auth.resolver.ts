import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { SignupInput } from '@modules/auth/dto/signup.input';
import { LoginInput } from '@modules/auth/dto/login.input';

@Resolver()
export class AuthResolver {
    constructor(private authService: AuthService) {}

    @Mutation(() => String)
    async signup(@Args('input') input: SignupInput) {
        const result = await this.authService.signup(input);
        return result.token;
    }

    @Mutation(() => String)
    async login(@Args('input') input: LoginInput) {
        const result = await this.authService.login(input);
        return result.token;
    }
}
