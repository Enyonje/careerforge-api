import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { HrService } from './hr.service';
import { CreateJobDto } from './dto/create-job.dto';

@Controller('v1/integrations/hr')
export class HrController {
    constructor(private readonly hrService: HrService) { }

    @Get('employee/:id')
    async getEmployee(@Param('id') id: string) {
        return this.hrService.getEmployeeProfile(id);
    }

    @Post('jobs')
    async createJob(@Body() jobData: CreateJobDto) {
        // ✅ jobData now includes company
        return this.hrService.syncJobPosting(jobData);
    }
}
