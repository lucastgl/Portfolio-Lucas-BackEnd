import { Inject, Injectable } from '@nestjs/common';
import { SkillCategory } from '../../domain/entities/skill-category.entity';
import type { SkillsRepository } from '../../domain/repositories/skills.repository';
import { SKILLS_REPOSITORY } from '../../domain/repositories/skills.repository';

@Injectable()
export class GetSkillsUseCase {
  constructor(
    @Inject(SKILLS_REPOSITORY)
    private readonly skillsRepository: SkillsRepository,
  ) {}

  execute(): Promise<SkillCategory[]> {
    return this.skillsRepository.findAll();
  }
}
