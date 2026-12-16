"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResumeAnalysisPrompt = void 0;
const ResumeAnalysisPrompt = (resumeText) => `
You are an AI career assistant. Analyze the following resume text:

${resumeText}

Return:
- Key skills extracted
- Strengths
- Weaknesses
- Suggested job roles
- Recommended learning paths
`;
exports.ResumeAnalysisPrompt = ResumeAnalysisPrompt;
//# sourceMappingURL=resume-analysis.prompt.js.map