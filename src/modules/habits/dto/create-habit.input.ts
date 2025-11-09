import { InputType, Field, Int } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';

@InputType()
export class CreateHabitInput {
    @Field()
    @IsNotEmpty()
    name: string;

    @Field({ nullable: true })
    description?: string;

    @Field(() => Int)
    userId: number;
}
