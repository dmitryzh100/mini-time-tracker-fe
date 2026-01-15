import type { ValidationRule } from "@common/interfaces/validation.interface";
import { ActivityField } from "./activity.enums";

export const activityValidationRules: Record<ActivityField, ValidationRule> = {
  [ActivityField.TaskName]: {
    minLength: 1,
    maxLength: 100,
  },
  [ActivityField.ProjectId]: {
    minLength: 1,
    min: 1,
  },
  [ActivityField.Hours]: {
    minLength: 1,
    min: 0.1,
    max: 24,
  },
  [ActivityField.Description]: {
    minLength: 1,
    maxLength: 1000,
  },
};
