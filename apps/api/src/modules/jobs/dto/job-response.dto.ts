// apps/api/src/modules/jobs/dto/job-response.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class JobResponseDto {
    @ApiProperty()
    id: string;

    @ApiProperty()
    title: string;

    @ApiProperty()
    company: string;

    @ApiProperty({ required: false })
    location?: string;

    @ApiProperty({ required: false })
    description?: string;

    @ApiProperty({ required: false })
    externalUrl?: string;

    @ApiProperty({ required: false })
    source?: string;

    @ApiProperty()
    verified: boolean;

    @ApiProperty()
    createdAt: Date;

    @ApiProperty()
    updatedAt: Date;
}
