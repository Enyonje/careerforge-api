// apps/api/src/modules/jobs/jobs.controller.ts
import { Controller, Get } from '@nestjs/common';
import { JobsService } from './jobs.service';
import { JobResponseDto } from './dto/job-response.dto';

@Controller('jobs')
export class JobsController {
    constructor(private readonly jobsService: JobsService) { }

    @Get('verified')
    async getVerifiedJobs(): Promise<{ jobs: JobResponseDto[] }> {
        const jobs = await this.jobsService.getVerifiedJobs();

        const formattedJobs: JobResponseDto[] = jobs.map(job => ({
            id: job.id,
            title: job.title,
            company: job.company,
            location: job.location,
            description: job.description,
            externalUrl: job.externalUrl,
            source: job.source,
            verified: job.verified,
            createdAt: job.createdAt,
            updatedAt: job.updatedAt,
        }));

        // ✅ Always wrap in { jobs: [...] }
        return { jobs: formattedJobs };
    }
}
