export type ValidationStrategy<T> = {
  validate: (data: unknown) => ValidationResult<T>;
};

export interface ValidationResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export function validateWithStrategy<T>(
  strategy: ValidationStrategy<T>,
  data: unknown
): ValidationResult<T> {
  return strategy.validate(data);
}
