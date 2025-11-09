import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class TrackProgressInput {
    @Field(() => Int)
    habitId: number;

    @Field()
    date: string;

    @Field()
    completed: boolean;
}
