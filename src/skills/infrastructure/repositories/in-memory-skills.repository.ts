import { Injectable } from '@nestjs/common';
import { SkillCategory } from '../../domain/entities/skill-category.entity';
import { SkillsRepository } from '../../domain/repositories/skills.repository';

@Injectable()
export class InMemorySkillsRepository implements SkillsRepository {
  private readonly data: SkillCategory[] = [
    new SkillCategory('1', 'Frontend', [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind',
      'Redux',
      'Zustand',
      'Styled-components',
    ]),
    new SkillCategory('2', 'Backend', [
      'Nest.js',
      'Node.js',
      'REST APIs',
      'Microservices',
      'Java',
      'Spring Boot',
    ]),
    new SkillCategory('3', 'Data & AI', [
      'AWS DynamoDB',
      'AWS Glue',
      'AWS Athena',
      'AWS Cognito',
      'Supabase',
      'pgvector',
      'LLMs',
      'AI Agents',
    ]),
    new SkillCategory('4', 'Databases', [
      'MySQL',
      'PostgreSQL',
      'DynamoDB',
      'Supabase',
    ]),
    new SkillCategory('5', 'Testing', [
      'Jest',
      'React Testing Library',
      'Postman',
      'DataDog',
      'Sentry',
    ]),
    new SkillCategory('6', 'PM & Process', [
      'Scrum',
      'Agile',
      'PMI',
      'Jira',
      'Notion',
      'Backlog Management',
      'Technical Documentation',
    ]),
  ];

  async findAll(): Promise<SkillCategory[]> {
    return this.data;
  }
}
