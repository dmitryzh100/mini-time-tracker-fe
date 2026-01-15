import type { ValidationRule } from "@common/interfaces/validation.interface";
import { AttachmentField, LeaveField } from "./leave.enums";

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const MAX_FILES_PER_LEAVE = 5;

export const leaveValidationRules: Record<LeaveField, ValidationRule> = {
  [LeaveField.Type]: {},
  [LeaveField.StartDate]: {
    minLength: 1,
  },
  [LeaveField.EndDate]: {
    minLength: 1,
  },
  [LeaveField.Reason]: {
    maxLength: 500,
  },
};

export const attachmentValidationRules: Record<AttachmentField, ValidationRule> = {
  [AttachmentField.File]: {},
  [AttachmentField.Filename]: {
    maxLength: 255,
  },
  [AttachmentField.MimeType]: {},
  [AttachmentField.Size]: {
    max: MAX_FILE_SIZE,
  },
};

export const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;
