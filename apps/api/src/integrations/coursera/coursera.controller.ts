import { Controller, Get, Query } from '@nestjs/common';
import { CourseraService } from './coursera.service';

@Controller('v1/integrations/coursera')
export class CourseraController {
    constructor(private readonly courseraService: CourseraService) { }

    @Get('courses')
    async getCourses(@Query('q') query: string) {
        return this.courseraService.fetchCourses(query);
    }
}
