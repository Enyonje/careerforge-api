// apps/api/src/modules/jobs/jobs.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class JobsService {
    constructor(private readonly prisma: PrismaService) { }

    // Fetch only verified jobs from the database
    async getVerifiedJobs() {
        return this.prisma.job.findMany({
            where: { verified: true },
            orderBy: { createdAt: 'desc' },
        });
    }
}
