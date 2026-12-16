"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkillGapPrompt = void 0;
const SkillGapPrompt = (currentSkills, requiredSkills) => `
Compare the user's current skills: ${currentSkills.join(', ')}
Against required skills: ${requiredSkills.join(', ')}.

Return:
- Skills already mastered
- Skills partially covered
- Skills missing
- Priority order for learning
`;
exports.SkillGapPrompt = SkillGapPrompt;
//# sourceMappingURL=skill-gap.prompt.js.map