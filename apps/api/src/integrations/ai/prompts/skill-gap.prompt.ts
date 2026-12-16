export const SkillGapPrompt = (currentSkills: string[], requiredSkills: string[]) => `
Compare the user's current skills: ${currentSkills.join(', ')}
Against required skills: ${requiredSkills.join(', ')}.

Return:
- Skills already mastered
- Skills partially covered
- Skills missing
- Priority order for learning
`;
