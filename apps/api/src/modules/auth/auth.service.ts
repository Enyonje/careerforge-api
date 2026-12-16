import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserRepository } from '../users/users.repository';
import { PrismaService } from '../../database/prisma.service';
import { MailerService } from './mailer/mailer.service';
import { User } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepo: UserRepository,
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
    private readonly mailerService: MailerService,
  ) { }

  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.userRepo.findByEmail(email);
    if (!user || !user.password) throw new UnauthorizedException('Invalid credentials');

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throw new UnauthorizedException('Invalid credentials');

    return user;
  }

  async login(dto: { email: string; password: string }) {
    const user = await this.validateUser(dto.email, dto.password);
    const payload = { sub: user.id, role: user.role };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      },
    };
  }

  async register(dto: { email: string; fullName: string; password: string }) {
    const existing = await this.userRepo.findByEmail(dto.email);
    if (existing) throw new UnauthorizedException('Email already in use');

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const newUser = await this.userRepo.createUser({
      email: dto.email,
      fullName: dto.fullName,
      password: hashedPassword,
    });

    const payload = { sub: newUser.id, email: newUser.email, role: newUser.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: newUser.id,
        email: newUser.email,
        fullName: newUser.fullName,
        role: newUser.role,
      },
    };
  }

  async forgotPassword(email: string) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) throw new UnauthorizedException('User not found');

    const resetToken = this.jwtService.sign({ userId: user.id }, { expiresIn: '15m' });

    await this.prisma.passwordReset.create({
      data: { userId: user.id, token: resetToken },
    });

    const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

    await this.mailerService.sendMail(
      user.email,
      'Password Reset Request',
      `Click here to reset your password: ${resetLink}`,
      `<p>Click <a href="${resetLink}">here</a> to reset your password.</p>`
    );

    return { message: 'Password reset link sent to your email.' };
  }

  async resetPassword(token: string, newPassword: string) {
    try {
      const payload = this.jwtService.verify(token);
      const userId = payload.userId;

      const hashedPassword = await bcrypt.hash(newPassword, 10);

      await this.prisma.user.update({
        where: { id: userId },
        data: { password: hashedPassword },
      });

      await this.prisma.passwordReset.deleteMany({ where: { userId } });

      return { message: 'Password reset successful.' };
    } catch {
      throw new UnauthorizedException('Invalid or expired reset token.');
    }
  }
}
