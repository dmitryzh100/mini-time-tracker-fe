import { z } from "zod";
import { Messages, DATE_FORMAT_REGEX } from "@common/constants";
import { FieldNames, Validation, TimeEntryField } from "@common/validation";

const rules = {
  date: Validation.timeEntry(TimeEntryField.Date),
  hours: Validation.timeEntry(TimeEntryField.Hours),
  description: Validation.timeEntry(TimeEntryField.Description),
  projectId: Validation.timeEntry(TimeEntryField.ProjectId),
};

const fields = {
  date: FieldNames.timeEntry(TimeEntryField.Date),
  hours: FieldNames.timeEntry(TimeEntryField.Hours),
  description: FieldNames.timeEntry(TimeEntryField.Description),
  projectId: FieldNames.timeEntry(TimeEntryField.ProjectId),
};

export const timeEntrySchema = z.object({
  date: z
    .string({ message: Messages.required(fields.date) })
    .min(rules.date.minLength!, Messages.required(fields.date))
    .regex(DATE_FORMAT_REGEX, Messages.date(fields.date)),
  projectId: z
    .string({ message: Messages.required(fields.projectId) })
    .min(rules.projectId.minLength!, Messages.required(fields.projectId))
    .transform((val) => parseInt(val, 10))
    .refine((val) => !isNaN(val) && val > 0, Messages.positive(fields.projectId)),
  hours: z
    .string({ message: Messages.required(fields.hours) })
    .min(rules.hours.minLength!, Messages.required(fields.hours))
    .transform((val) => parseFloat(val))
    .refine((val) => !isNaN(val) && val > 0, Messages.positive(fields.hours))
    .refine((val) => val <= rules.hours.max!, Messages.max(fields.hours, rules.hours.max!)),
  description: z
    .string({ message: Messages.required(fields.description) })
    .min(rules.description.minLength!, Messages.required(fields.description))
    .max(rules.description.maxLength!, Messages.maxLength(fields.description, rules.description.maxLength!))
    .transform((val) => val.trim()),
});

export type TimeEntryFormData = z.infer<typeof timeEntrySchema>;

export const timeEntryFormSchema = z.object({
  date: z
    .string({ message: Messages.required(fields.date) })
    .min(rules.date.minLength!, Messages.required(fields.date)),
  projectId: z
    .string({ message: Messages.required(fields.projectId) })
    .min(rules.projectId.minLength!, Messages.required(fields.projectId)),
  hours: z
    .string({ message: Messages.required(fields.hours) })
    .min(rules.hours.minLength!, Messages.required(fields.hours))
    .refine((val) => {
      const num = parseFloat(val);

      return !isNaN(num) && num > 0;
    }, Messages.positive(fields.hours))
    .refine((val) => {
      const num = parseFloat(val);

      return num <= rules.hours.max!;
    }, Messages.max(fields.hours, rules.hours.max!)),
  description: z
    .string({ message: Messages.required(fields.description) })
    .min(rules.description.minLength!, Messages.required(fields.description))
    .max(rules.description.maxLength!, Messages.maxLength(fields.description, rules.description.maxLength!)),
});

export type TimeEntryFormValues = z.infer<typeof timeEntryFormSchema>;
