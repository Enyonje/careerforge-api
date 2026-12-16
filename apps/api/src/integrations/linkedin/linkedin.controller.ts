import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { LinkedinService } from './linkedin.service';

@Controller('v1/integrations/linkedin')
export class LinkedinController {
    constructor(private readonly linkedinService: LinkedinService) { }

    @Get('profile/:id')
    async getProfile(@Param('id') linkedinId: string) {
        return this.linkedinService.fetchProfile(linkedinId);
    }

    @Post('update')
    async postUpdate(@Body('content') content: string) {
        return this.linkedinService.postUpdate(content);
    }
}
