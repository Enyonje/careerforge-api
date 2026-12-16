export const JobRecommendationPrompt = (userSkills: string[], targetRole: string) => `
You are an AI career coach. The user has skills: ${userSkills.join(', ')}.
They want to target the role: ${targetRole}.

Return:
- Missing skills
- Recommended resources (courses, projects, mentorship)
- Step-by-step roadmap to reach the role
`;
