import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { PromptService } from './prompts/prompt.service';

@Injectable()
export class AiService {
    constructor(
        private readonly http: HttpService,
        private readonly promptService: PromptService,
    ) { }

    async analyzeResume(resumeText: string) {
        const prompt = this.promptService.buildResumeAnalysis(resumeText);

        const response = await firstValueFrom(
            this.http.post(process.env.AI_API_URL + '/chat', { prompt }, {
                headers: { Authorization: `Bearer ${process.env.AI_API_KEY}` },
            }),
        );

        return response.data; // ✅ now works
    }
}
