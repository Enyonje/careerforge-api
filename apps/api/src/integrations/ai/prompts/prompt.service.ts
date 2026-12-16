import { Injectable } from '@nestjs/common';
import { ResumeAnalysisPrompt } from './resume-analysis.prompt';
import { JobRecommendationPrompt } from './job-recommendation.prompt';
import { SkillGapPrompt } from './skill-gap.prompt';

@Injectable()
export class PromptService {
    /**
     * Build a resume analysis prompt
     */
    buildResumeAnalysis(resumeText: string): string {
        return ResumeAnalysisPrompt(resumeText);
    }

    /**
     * Build a job recommendation prompt
     */
    buildJobRecommendation(userSkills: string[], targetRole: string): string {
        return JobRecommendationPrompt(userSkills, targetRole);
    }

    /**
     * Build a skill gap prompt
     */
    buildSkillGap(currentSkills: string[], requiredSkills: string[]): string {
        return SkillGapPrompt(currentSkills, requiredSkills);
    }
}
