// apps/api/src/modules/career-path/career-path.controller.ts
import { Controller, Get, Param } from '@nestjs/common';
import { CareerPathService } from './career-path.service';
import { CareerPathRequestDto, CareerPathResponseDto } from './dto/career-path.dto';

@Controller('v1/career-path') // ✅ include v1 so routes match
export class CareerPathController {
  constructor(private readonly careerPathService: CareerPathService) { }

  @Get(':userId')
  async getCareerPath(
    @Param() params: CareerPathRequestDto,
  ): Promise<CareerPathResponseDto> {
    return this.careerPathService.getCareerPathForUser(params.userId);
  }
}
