import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { UpdateUserInput } from './dto/update-user.input';

@Resolver(() => String)
export class UsersResolver {
    constructor(
        private usersService: UsersService
    ) {}

    @Query(() => [String])
    users() {
        return this.usersService.findAll();
    }

    @Query(() => String)
    user(@Args('id', { type: () => Int }) id: number) {
        return this.usersService.findOne(id);
    }

    @Mutation(() => String)
    updateUser(@Args('input') input: UpdateUserInput) {
        return this.usersService.update(input);
    }

    @Mutation(() => String)
    deleteUser(@Args('id', { type: () => Int }) id: number) {
        return this.usersService.remove(id);
    }
}
