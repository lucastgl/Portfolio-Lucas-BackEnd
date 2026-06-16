export class SkillCategory {
  constructor(
    public readonly id: string,
    public readonly label: string,
    public readonly skills: string[],
  ) {}
}
