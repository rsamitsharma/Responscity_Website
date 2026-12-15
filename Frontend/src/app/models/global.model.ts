export interface Environment {
  // Base URL of the NestJS backend, including its /api prefix.
  url: string;
  production?: boolean;
}
