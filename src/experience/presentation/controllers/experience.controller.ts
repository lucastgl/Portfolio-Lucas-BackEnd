import { Controller, Get } from '@nestjs/common';
import { GetExperiencesUseCase } from '../../application/use-cases/get-experiences.use-case';
import { ExperienceResponseDto } from '../dto/experience-response.dto';

@Controller('experience')
export class ExperienceController {
  constructor(private readonly getExperiencesUseCase: GetExperiencesUseCase) {}

  @Get()
  async findAll(): Promise<ExperienceResponseDto[]> {
    const experiences = await this.getExperiencesUseCase.execute();
    return experiences.map(ExperienceResponseDto.fromEntity);
  }
}
