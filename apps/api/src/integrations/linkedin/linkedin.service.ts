import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class LinkedinService {
    constructor(private readonly http: HttpService) { }

    async fetchProfile(linkedinId: string) {
        const response = await firstValueFrom(
            this.http.get(
                `https://api.linkedin.com/v2/people/(id:${linkedinId})`,
                {
                    headers: { Authorization: `Bearer ${process.env.LINKEDIN_API_KEY}` },
                },
            ),
        );

        return response.data; // ✅ safe now
    }

    async postUpdate(content: string) {
        const response = await firstValueFrom(
            this.http.post(
                'https://api.linkedin.com/v2/shares',
                { content },
                {
                    headers: { Authorization: `Bearer ${process.env.LINKEDIN_API_KEY}` },
                },
            ),
        );

        return response.data; // ✅ safe now
    }
}
