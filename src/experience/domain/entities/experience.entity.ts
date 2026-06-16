export class Experience {
  constructor(
    public readonly id: string,
    public readonly role: string,
    public readonly company: string,
    public readonly period: string,
    public readonly country: string,
    public readonly format: string,
    public readonly highlights: string[],
    public readonly stack: string[],
    public readonly current: boolean,
  ) {}
}
