import type { ValidationRule } from "@common/interfaces/validation.interface";
import { TimeEntryField } from "./time-entry.enums";

export const timeEntryValidationRules: Record<TimeEntryField, ValidationRule> = {
  [TimeEntryField.Date]: {
    minLength: 1,
  },
  [TimeEntryField.Hours]: {
    minLength: 1,
    min: 0.1,
    max: 24,
  },
  [TimeEntryField.Description]: {
    minLength: 1,
    maxLength: 500,
  },
  [TimeEntryField.ProjectId]: {
    minLength: 1,
    min: 1,
  },
};
