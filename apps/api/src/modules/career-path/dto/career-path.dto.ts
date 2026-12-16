import { IsString, IsBoolean, IsNumber, IsOptional, IsArray } from 'class-validator';

export class CareerPathRequestDto {
    @IsString()
    userId: string;
}

export class ResourceDto {
    @IsString()
    skill: string;

    @IsString()
    url: string;
}

export class RoleDto {
    @IsString()
    id: string;

    @IsString()
    name: string;

    @IsBoolean()
    eligible: boolean;

    @IsNumber()
    readiness: number;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    missingSkills?: string[];

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    recommendations?: string[];

    @IsOptional()
    @IsArray()
    resources?: ResourceDto[];
}

export class CareerPathResponseDto {
    @IsArray()
    roles: RoleDto[];
}
