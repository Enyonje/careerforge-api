import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
    @IsString()
    fullName: string;   // ✅ use fullName, not username

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(6)
    password: string;
}
