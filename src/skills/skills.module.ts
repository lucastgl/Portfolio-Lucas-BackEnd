import { Module } from '@nestjs/common';
import { SKILLS_REPOSITORY } from './domain/repositories/skills.repository';
import { InMemorySkillsRepository } from './infrastructure/repositories/in-memory-skills.repository';
import { GetSkillsUseCase } from './application/use-cases/get-skills.use-case';
import { SkillsController } from './presentation/controllers/skills.controller';

@Module({
  controllers: [SkillsController],
  providers: [
    {
      provide: SKILLS_REPOSITORY,
      useClass: InMemorySkillsRepository,
      // To migrate to DB: swap useClass for TypeOrmSkillsRepository
    },
    GetSkillsUseCase,
  ],
})
export class SkillsModule {}
