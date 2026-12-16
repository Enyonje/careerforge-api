import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { User } from '@prisma/client'; // ✅ use generated type

@Injectable()
export class UserRepository {
    constructor(private readonly prisma: PrismaService) { }

    async findById(id: string): Promise<User | null> {
        return this.prisma.user.findUnique({ where: { id } });
    }

    async findByEmail(email: string): Promise<User | null> {
        // ✅ just return the full user object, no manual select
        return this.prisma.user.findUnique({ where: { email } });
    }

    async createUser(data: { email: string; fullName?: string; password: string }): Promise<User> {
        return this.prisma.user.create({
            data: {
                email: data.email,
                fullName: data.fullName,
                password: data.password,
                role: 'learner', // ✅ default role
            },
        });
    }

    async updateUser(id: string, data: Partial<User>): Promise<User> {
        return this.prisma.user.update({
            where: { id },
            data,
        });
    }

    async deleteUser(id: string): Promise<User> {
        return this.prisma.user.delete({ where: { id } });
    }
}
