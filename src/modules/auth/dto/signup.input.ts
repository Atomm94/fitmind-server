import { InputType, Field } from '@nestjs/graphql';
import {IsEmail, IsOptional, MinLength} from 'class-validator';

@InputType()
export class SignupInput {
    @Field()
    @IsEmail()
    email: string;

    @Field()
    @MinLength(6)
    password: string;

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
