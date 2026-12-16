// apps/api/src/modules/users/users.module.ts
import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UserRepository } from './users.repository';
import { PrismaService } from '../../database/prisma.service';
import { UsersController } from './users.controller';

@Module({
    providers: [UsersService, UserRepository, PrismaService],
    controllers: [UsersController],
    exports: [UsersService], // ✅ export service
})
export class UsersModule { }
