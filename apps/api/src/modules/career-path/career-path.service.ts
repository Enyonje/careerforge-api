import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CareerPathResponseDto } from './dto/career-path.dto';

@Injectable()
export class CareerPathService {
  constructor(private readonly prisma: PrismaService) { }

  async getCareerPathForUser(userId: string): Promise<CareerPathResponseDto> {
    const careerPath = await this.prisma.careerPath.findUnique({
      where: { userId },
      include: { roles: true },
    });

    if (!careerPath) {
      throw new NotFoundException('Career path not found for user');
    }

    return {
      roles: careerPath.roles.map(role => ({
        id: role.id,
        name: role.name,
        eligible: role.eligible,
        readiness: role.readiness,
        description: role.description,
        missingSkills: role.missingSkills,
        recommendations: role.recommendations,
        resources: role.resources as any,
      })),
    };
  }
}
