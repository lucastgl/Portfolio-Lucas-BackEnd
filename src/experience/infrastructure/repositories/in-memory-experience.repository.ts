import { Injectable } from '@nestjs/common';
import { Experience } from '../../domain/entities/experience.entity';
import { ExperienceRepository } from '../../domain/repositories/experience.repository';

@Injectable()
export class InMemoryExperienceRepository implements ExperienceRepository {
  private readonly data: Experience[] = [
    new Experience(
      '1',
      'Tech Lead & Project Coordinator',
      'Tuki',
      'Sep 2024 – Present',
      'Argentina',
      'Remote',
      [
        'Led architecture improvements and sprint coordination, defining technical direction across the engineering team.',
        'Planned and deployed a semantic search engine using vector embeddings (Supabase pgvector).',
        'Automated workflows with AI agents, reducing manual overhead and improving operational efficiency.',
        'Coordinated critical AWS integrations: DynamoDB, Glue, Athena, Cognito.',
        'Defined reusable frontend component standards to accelerate delivery timelines.',
      ],
      ['TypeScript', 'Nest.js', 'React', 'Next.js', 'AWS', 'Supabase', 'DynamoDB', 'LLMs'],
      true,
    ),
    new Experience(
      '2',
      'Full Stack Developer',
      'Multitravel.com',
      'Sep 2023 – Sep 2024',
      'Argentina',
      'Hybrid',
      [
        'Coordinated regular release cycles in a Scrum team, managing stakeholder expectations.',
        'Led integration of external supplier APIs and microservice development.',
        'Introduced reusable component architecture that reduced new feature development time by ~30%.',
        'Deployed Strapi on AWS to centralize content management.',
        'Implemented Jest test suite to reduce regression risk.',
      ],
      ['TypeScript', 'Nest.js', 'React', 'Next.js', 'MySQL', 'Strapi', 'AWS', 'Zustand'],
      false,
    ),
    new Experience(
      '3',
      'Full Stack Developer',
      'Luxury Presence',
      'Dec 2022 – Sep 2023',
      'United States',
      'Remote',
      [
        'Delivered 30+ pixel-perfect websites using Next.js, coordinating with international teams.',
        'Acted as technical point of contact between clients and the development team.',
        'Customized UX to match luxury brand identities with high design precision.',
      ],
      ['TypeScript', 'React', 'Next.js', 'Java', 'Spring Boot', 'Styled-components'],
      false,
    ),
    new Experience(
      '4',
      'Full Stack Developer',
      'Farmacity',
      'Oct 2020 – Jan 2023',
      'Argentina',
      'Remote',
      [
        'Built 20+ responsive pages using React.js with integrated tracking scripts.',
        'Created modular templates to accelerate campaign launch times.',
        'Developed microservices for supplier API connectivity.',
      ],
      ['TypeScript', 'React', 'Java', 'Spring Boot', 'Styled-components'],
      false,
    ),
  ];

  async findAll(): Promise<Experience[]> {
    return this.data;
  }
}
