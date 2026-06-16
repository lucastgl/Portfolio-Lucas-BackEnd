export class ExperienceResponseDto {
  id: string;
  role: string;
  company: string;
  period: string;
  country: string;
  format: string;
  highlights: string[];
  stack: string[];
  current: boolean;

  static fromEntity(entity: {
    id: string;
    role: string;
    company: string;
    period: string;
    country: string;
    format: string;
    highlights: string[];
    stack: string[];
    current: boolean;
  }): ExperienceResponseDto {
    const dto = new ExperienceResponseDto();
    dto.id = entity.id;
    dto.role = entity.role;
    dto.company = entity.company;
    dto.period = entity.period;
    dto.country = entity.country;
    dto.format = entity.format;
    dto.highlights = entity.highlights;
    dto.stack = entity.stack;
    dto.current = entity.current;
    return dto;
  }
}
