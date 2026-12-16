import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';   // <-- correct import
import { JobsService } from './jobs.service';
import { JobsController } from './jobs.controller';
import { PrismaService } from '../../database/prisma.service';

@Module({
    imports: [HttpModule],   // <-- register HttpModule
    providers: [JobsService, PrismaService],
    controllers: [JobsController],
    exports: [JobsService],
})
export class JobsModule { }
