import { Inject, Injectable } from '@nestjs/common';
import { Experience } from '../../domain/entities/experience.entity';
import type { ExperienceRepository } from '../../domain/repositories/experience.repository';
import { EXPERIENCE_REPOSITORY } from '../../domain/repositories/experience.repository';

@Injectable()
export class GetExperiencesUseCase {
  constructor(
    @Inject(EXPERIENCE_REPOSITORY)
    private readonly experienceRepository: ExperienceRepository,
  ) {}

  execute(): Promise<Experience[]> {
    return this.experienceRepository.findAll();
  }
}
