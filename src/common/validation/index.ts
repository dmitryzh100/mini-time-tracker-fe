import type { ValidationRule } from "@common/interfaces/validation.interface";

// Minimum string length for required field checks
export const MIN_REQUIRED_LENGTH = 1;

// User
export {
  UserField,
  userValidationRules,
  userFieldNames,
} from "./user";

// Time Entry
export {
  TimeEntryField,
  timeEntryValidationRules,
  timeEntryFieldNames,
} from "./time-entry";

// Leave
export {
  LeaveField,
  AttachmentField,
  leaveValidationRules,
  attachmentValidationRules,
  leaveFieldNames,
  attachmentFieldNames,
  MAX_FILE_SIZE,
  MAX_FILES_PER_LEAVE,
  ALLOWED_MIME_TYPES,
} from "./leave";

// Activity
export {
  ActivityField,
  activityValidationRules,
  activityFieldNames,
} from "./activity";

// Aggregated imports for internal use
import { UserField, userValidationRules, userFieldNames } from "./user";
import { TimeEntryField, timeEntryValidationRules, timeEntryFieldNames } from "./time-entry";
import { LeaveField, AttachmentField, leaveValidationRules, attachmentValidationRules, leaveFieldNames, attachmentFieldNames } from "./leave";
import { ActivityField, activityValidationRules, activityFieldNames } from "./activity";

// Validation rules accessor (like backend)
export const Validation = {
  user: (field: UserField): ValidationRule => userValidationRules[field],
  timeEntry: (field: TimeEntryField): ValidationRule => timeEntryValidationRules[field],
  leave: (field: LeaveField): ValidationRule => leaveValidationRules[field],
  attachment: (field: AttachmentField): ValidationRule => attachmentValidationRules[field],
  activity: (field: ActivityField): ValidationRule => activityValidationRules[field],
} as const;

// Field names accessor (like backend)
export const FieldNames = {
  user: (field: UserField): string => userFieldNames[field],
  timeEntry: (field: TimeEntryField): string => timeEntryFieldNames[field],
  leave: (field: LeaveField): string => leaveFieldNames[field],
  attachment: (field: AttachmentField): string => attachmentFieldNames[field],
  activity: (field: ActivityField): string => activityFieldNames[field],
} as const;
