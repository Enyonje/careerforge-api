"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobRecommendationPrompt = void 0;
const JobRecommendationPrompt = (userSkills, targetRole) => `
You are an AI career coach. The user has skills: ${userSkills.join(', ')}.
They want to target the role: ${targetRole}.

Return:
- Missing skills
- Recommended resources (courses, projects, mentorship)
- Step-by-step roadmap to reach the role
`;
exports.JobRecommendationPrompt = JobRecommendationPrompt;
//# sourceMappingURL=job-recommendation.prompt.js.map