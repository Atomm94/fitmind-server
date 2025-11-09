import { InputType, Field, Int } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class UpdateUserInput {
    @Field(() => Int)
    id: number;

    @Field({ nullable: true })
    @IsOptional()
    firstName?: string;

    @Field({ nullable: true })
    @IsOptional()
    lastName?: string;

    @Field({ nullable: true })
    @IsOptional()
    birthday?: Date;
}
