import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class CourseraService {
    constructor(private readonly http: HttpService) { }

    async fetchCourses(query: string) {
        const response = await firstValueFrom(
            this.http.get(
                `https://api.coursera.org/api/courses.v1?q=${encodeURIComponent(query)}`
            ),
        );

        return response.data; // ✅ now works
    }
}
