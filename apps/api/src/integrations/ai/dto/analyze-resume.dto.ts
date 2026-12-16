import { IsString, MinLength } from 'class-validator';

export class AnalyzeResumeDto {
    @IsString()
    @MinLength(50, { message: 'Resume text must be at least 50 characters long.' })
    resumeText: string;
}
