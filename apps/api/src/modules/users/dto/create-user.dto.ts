// apps/api/src/modules/users/dto/create-user.dto.ts
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
    @IsEmail()
    email: string;

    @IsString()
    fullName: string; // ✅ added

    @IsString()
    @MinLength(6)
    password: string;
}
