// apps/api/src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { DatabaseModule } from './database/database.module';
import { HealthModule } from './health/health.module';

import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';   // ✅ plural
import { SkillsModule } from './modules/skills/skills.module';
import { RolesModule } from './modules/roles/roles.module';
import { JobsModule } from './modules/jobs/jobs.module';       // ✅ added import
import { SkillGapModule } from './modules/skill-gap/skill-gap.module';
import { CareerPathModule } from './modules/career-path/career-path.module';
import { RecommendationsModule } from './modules/recommendations/recommendations.module';

@Module({
  imports: [
    // ✅ Global config for environment variables
    ConfigModule.forRoot({ isGlobal: true }),

    // ✅ Core infrastructure modules
    DatabaseModule,
    HealthModule,

    // ✅ Feature modules
    AuthModule,
    UsersModule,
    SkillsModule,
    RolesModule,
    JobsModule,
    SkillGapModule,
    CareerPathModule,
    RecommendationsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
