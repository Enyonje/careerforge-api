import { IsString, MinLength, IsOptional } from 'class-validator';

export class CreateJobDto {
    @IsString()
    @MinLength(3)
    title: string;

    @IsString()
    @MinLength(10)
    description: string;

    @IsString()
    @MinLength(2)
    company: string;   // ✅ required

    @IsOptional()
    @IsString()
    location?: string;
}
