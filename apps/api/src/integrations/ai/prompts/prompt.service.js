"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PromptService = void 0;
const common_1 = require("@nestjs/common");
const resume_analysis_prompt_1 = require("./resume-analysis.prompt");
const job_recommendation_prompt_1 = require("./job-recommendation.prompt");
const skill_gap_prompt_1 = require("./skill-gap.prompt");
let PromptService = class PromptService {
    /**
     * Build a resume analysis prompt
     */
    buildResumeAnalysis(resumeText) {
        return (0, resume_analysis_prompt_1.ResumeAnalysisPrompt)(resumeText);
    }
    /**
     * Build a job recommendation prompt
     */
    buildJobRecommendation(userSkills, targetRole) {
        return (0, job_recommendation_prompt_1.JobRecommendationPrompt)(userSkills, targetRole);
    }
    /**
     * Build a skill gap prompt
     */
    buildSkillGap(currentSkills, requiredSkills) {
        return (0, skill_gap_prompt_1.SkillGapPrompt)(currentSkills, requiredSkills);
    }
};
exports.PromptService = PromptService;
exports.PromptService = PromptService = __decorate([
    (0, common_1.Injectable)()
], PromptService);
