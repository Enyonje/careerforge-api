// apps/api/src/modules/career-path/career-path.module.ts
import { Module } from '@nestjs/common';
import { CareerPathService } from './career-path.service';
import { CareerPathController } from './career-path.controller';
import { UsersModule } from '../users/users.module'; // ✅ plural

@Module({
  imports: [UsersModule], // ✅ ensures UsersService is available
  providers: [CareerPathService],
  controllers: [CareerPathController],
  exports: [CareerPathService],
})
export class CareerPathModule { }
