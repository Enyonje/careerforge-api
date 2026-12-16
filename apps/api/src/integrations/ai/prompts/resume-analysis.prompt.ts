export const ResumeAnalysisPrompt = (resumeText: string) => `
You are an AI career assistant. Analyze the following resume text:

${resumeText}

Return:
- Key skills extracted
- Strengths
- Weaknesses
- Suggested job roles
- Recommended learning paths
`;
