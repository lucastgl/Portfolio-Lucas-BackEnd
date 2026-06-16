import { Experience } from '../entities/experience.entity';

export interface ExperienceRepository {
  findAll(): Promise<Experience[]>;
}

export const EXPERIENCE_REPOSITORY = Symbol('EXPERIENCE_REPOSITORY');
