import { Controller, Post, Body } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('v1/integrations/ai')
export class AiController {
    constructor(private readonly aiService: AiService) { }

    @Post('analyze-resume')
    async analyzeResume(@Body('resumeText') resumeText: string) {
        return this.aiService.analyzeResume(resumeText);
    }
}
