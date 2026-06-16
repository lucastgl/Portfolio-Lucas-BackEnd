import { Module } from '@nestjs/common';
import { EXPERIENCE_REPOSITORY } from './domain/repositories/experience.repository';
import { InMemoryExperienceRepository } from './infrastructure/repositories/in-memory-experience.repository';
import { GetExperiencesUseCase } from './application/use-cases/get-experiences.use-case';
import { ExperienceController } from './presentation/controllers/experience.controller';

@Module({
  controllers: [ExperienceController],
  providers: [
    {
      provide: EXPERIENCE_REPOSITORY,
      useClass: InMemoryExperienceRepository,
      // To migrate to DB: swap useClass for TypeOrmExperienceRepository
    },
    GetExperiencesUseCase,
  ],
})
export class ExperienceModule {}
