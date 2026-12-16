import { IsString, MinLength } from 'class-validator';

export class PostUpdateDto {
    @IsString()
    @MinLength(5, { message: 'Update content must be at least 5 characters long.' })
    content: string;
}
