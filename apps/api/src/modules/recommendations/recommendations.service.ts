import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class RecommendationsService {
  constructor(private readonly prisma: PrismaService) { }

  // Existing AI-style generator
  async generateRecommendations(input: {
    roleTitle: string;
    missingSkills: { skill: string; gap: number }[];
  }) {
    return {
      targetRole: input.roleTitle,
      recommendations: input.missingSkills.map((s) => ({
        skill: s.skill,
        action: `Improve ${s.skill} by ${s.gap} level(s)`,
        suggestedResources: ['Online course', 'Hands-on project', 'Mentorship'],
      })),
    };
  }

  // New DB-backed method for CareerPathService
  async getRecommendationsForUser(userId: string) {
    return this.prisma.recommendation.findMany({
      where: { userId },
    });
  }
}
