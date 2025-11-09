import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class RecommendInput {
    @Field(() => Int)
    userId: number;

    @Field(() => [String])
    habits: string[];

    @Field()
    progressScore: number;

    @Field({ nullable: true })
    mood?: string;
}
