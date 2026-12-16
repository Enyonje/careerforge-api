import { Controller, Get, Query } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CourseResponseDto } from './dto/course-response.dto';

@Controller('courses')
export class CoursesController {
    constructor(private readonly coursesService: CoursesService) { }

    @Get()
    async getCourses(@Query('skill') skill?: string): Promise<{ courses: CourseResponseDto[] }> {
        const courses = skill
            ? await this.coursesService.findBySkill(skill)
            : await this.coursesService.findAll();

        return { courses };
    }
}
