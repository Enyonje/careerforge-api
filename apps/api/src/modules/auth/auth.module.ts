import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { UserRepository } from '../users/users.repository'; // ✅ use repository
import { PrismaService } from '../../database/prisma.service';
import { MailerService } from './mailer/mailer.service';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'supersecret',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  providers: [
    AuthService,
    JwtStrategy,
    UserRepository,   // ✅ register repository
    PrismaService,    // ✅ register PrismaService
    MailerService,    // ✅ register MailerService
  ],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule { }
