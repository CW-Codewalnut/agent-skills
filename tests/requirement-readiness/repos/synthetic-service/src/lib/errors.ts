// SYNTHETIC FIXTURE
export class AppError extends Error {
  constructor(
    public readonly code: string,
    public readonly status: number,
    message?: string,
  ) {
    super(message ?? code);
  }
}

export const forbidden = (code: string) => new AppError(code, 403);
export const badRequest = (code: string) => new AppError(code, 400);
export const conflict = (code: string) => new AppError(code, 409);
