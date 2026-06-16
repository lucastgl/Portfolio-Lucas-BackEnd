import { Controller, Get } from '@nestjs/common';
import { GetSkillsUseCase } from '../../application/use-cases/get-skills.use-case';
import { SkillCategoryResponseDto } from '../dto/skills-response.dto';

@Controller('skills')
export class SkillsController {
  constructor(private readonly getSkillsUseCase: GetSkillsUseCase) {}

  @Get()
  async findAll(): Promise<SkillCategoryResponseDto[]> {
    const categories = await this.getSkillsUseCase.execute();
    return categories.map(SkillCategoryResponseDto.fromEntity);
  }
}
