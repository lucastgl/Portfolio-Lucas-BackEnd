export class SkillCategoryResponseDto {
  id: string;
  label: string;
  skills: string[];

  static fromEntity(entity: {
    id: string;
    label: string;
    skills: string[];
  }): SkillCategoryResponseDto {
    const dto = new SkillCategoryResponseDto();
    dto.id = entity.id;
    dto.label = entity.label;
    dto.skills = entity.skills;
    return dto;
  }
}
