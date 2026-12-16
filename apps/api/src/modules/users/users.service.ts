// apps/api/src/modules/users/users.service.ts
import { Injectable } from '@nestjs/common';
import { UserRepository } from './users.repository';

@Injectable()
export class UsersService {
    constructor(private readonly userRepository: UserRepository) { }

    async findById(id: string) {
        return this.userRepository.findById(id);
    }

    async findByEmail(email: string) {
        return this.userRepository.findByEmail(email);
    }

    async registerUser(email: string, fullName: string, password: string) {
        return this.userRepository.createUser({ email, fullName, password });
    }

    async create(dto: { email: string; fullName: string; password: string }) {
        return this.userRepository.createUser(dto);
    }

    async updateUser(
        id: string,
        dto: Partial<{ email: string; fullName: string; password: string }>,
    ) {
        return this.userRepository.updateUser(id, dto);
    }

    async deleteUser(id: string) {
        return this.userRepository.deleteUser(id);
    }
}
