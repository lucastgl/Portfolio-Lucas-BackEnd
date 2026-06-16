import { Module } from '@nestjs/common';
import { ExperienceModule } from './experience/experience.module';
import { SkillsModule } from './skills/skills.module';

@Module({
  imports: [ExperienceModule, SkillsModule],
})
export class AppModule {}
