// apps/api/src/modules/users/users.controller.ts
import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto, UpdateUserDto } from './dto';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get(':id')
    async getUserById(@Param('id') id: string) {
        const user = await this.usersService.findById(id);
        return {
            id: user.id,
            email: user.email,
            fullName: user.fullName,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    }

    @Get('email/:email')
    async getUserByEmail(@Param('email') email: string) {
        const user = await this.usersService.findByEmail(email);
        return {
            id: user.id,
            email: user.email,
            fullName: user.fullName,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    }

    @Post()
    async createUser(@Body() dto: CreateUserDto) {
        const user = await this.usersService.create(dto);
        return {
            id: user.id,
            email: user.email,
            fullName: user.fullName,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    }

    @Put(':id')
    async updateUser(@Param('id') id: string, @Body() dto: UpdateUserDto) {
        const user = await this.usersService.updateUser(id, dto);
        return {
            id: user.id,
            email: user.email,
            fullName: user.fullName,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    }

    @Delete(':id')
    async deleteUser(@Param('id') id: string) {
        await this.usersService.deleteUser(id);
        return { message: `User with id ${id} deleted successfully` };
    }
}
