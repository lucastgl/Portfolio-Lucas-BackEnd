import { SkillCategory } from '../entities/skill-category.entity';

export interface SkillsRepository {
  findAll(): Promise<SkillCategory[]>;
}

export const SKILLS_REPOSITORY = Symbol('SKILLS_REPOSITORY');
