export const Messages = {
  required: (field: string): string => `${field} is required`,

  minLength: (field: string, min: number): string =>
    `${field} must be at least ${min} characters`,

  maxLength: (field: string, max: number): string =>
    `${field} must be at most ${max} characters`,

  min: (field: string, min: number): string =>
    `${field} must be at least ${min}`,

  max: (field: string, max: number): string =>
    `${field} must be at most ${max}`,

  invalid: (field: string, value?: string): string =>
    value ? `Invalid ${field}: '${value}'` : `Invalid ${field}`,

  positive: (field: string): string => `${field} must be a positive number`,

  integer: (field: string): string => `${field} must be an integer`,

  date: (field: string): string => `${field} must be a valid date`,

  email: (field: string): string => `${field} must be a valid email address`,

  passwordMismatch: (): string => "Passwords do not match",

  passwordRequirements: (): string =>
    "Password must be at least 8 characters with uppercase, lowercase, and number",

  dateRange: (startField: string, endField: string): string =>
    `${endField} must be after or equal to ${startField}`,

  exceedsLimit: (field: string, limit: number): string =>
    `${field} exceeds the limit of ${limit}`,

  atLeastOne: (field: string): string => `At least one ${field} is required`,

  totalExceedsLimit: (field: string, limit: number): string =>
    `Total ${field} cannot exceed ${limit}`,

  fileRequired: (): string => "At least one file is required",

  invalidFileType: (allowed: string): string =>
    `Invalid file type. Allowed types: ${allowed}`,

  fileTooLarge: (maxSize: string): string =>
    `File size exceeds the maximum limit of ${maxSize}`,

  tooManyFiles: (max: number): string => `Maximum ${max} files allowed`,
} as const;
