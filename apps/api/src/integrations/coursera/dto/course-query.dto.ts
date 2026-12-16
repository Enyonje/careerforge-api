import { IsString, MinLength } from 'class-validator';

export class CourseQueryDto {
    @IsString()
    @MinLength(2, { message: 'Query must be at least 2 characters long.' })
    q: string;
}
