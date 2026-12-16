import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { Job, User } from '@prisma/client';

@Injectable()
export class HrService {
    constructor(private readonly prisma: PrismaService) { }

    async getEmployeeProfile(userId: string): Promise<User | null> {
        return this.prisma.user.findUnique({ where: { id: userId } });
    }

    async syncJobPosting(jobData: { title: string; description: string; company: string; location?: string }): Promise<Job> {
        return this.prisma.job.create({
            data: {
                title: jobData.title,
                description: jobData.description,
                company: jobData.company,
                location: jobData.location,
                verified: false,
            },
        });
    }
}
