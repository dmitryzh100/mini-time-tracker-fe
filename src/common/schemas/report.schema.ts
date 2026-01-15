import { z } from "zod";
import { Messages } from "@common/constants";
import {
  FieldNames,
  Validation,
  TimeEntryField,
  ActivityField,
  MIN_REQUIRED_LENGTH,
} from "@common/validation";

const activityRules = {
  taskName: Validation.activity(ActivityField.TaskName),
  projectId: Validation.activity(ActivityField.ProjectId),
  hours: Validation.activity(ActivityField.Hours),
  description: Validation.activity(ActivityField.Description),
};

const timeEntryRules = {
  date: Validation.timeEntry(TimeEntryField.Date),
};

const activityFields = {
  taskName: FieldNames.activity(ActivityField.TaskName),
  projectId: FieldNames.activity(ActivityField.ProjectId),
  hours: FieldNames.activity(ActivityField.Hours),
  description: FieldNames.activity(ActivityField.Description),
};

const timeEntryFields = {
  date: FieldNames.timeEntry(TimeEntryField.Date),
  hours: FieldNames.timeEntry(TimeEntryField.Hours),
};

export const activitySchema = z.object({
  id: z.string(),
  taskName: z
    .string({ message: Messages.required(activityFields.taskName) })
    .min(activityRules.taskName.minLength!, Messages.required(activityFields.taskName))
    .max(activityRules.taskName.maxLength!, Messages.maxLength(activityFields.taskName, activityRules.taskName.maxLength!)),
  projectId: z
    .string({ message: Messages.required(activityFields.projectId) })
    .min(activityRules.projectId.minLength!, Messages.required(activityFields.projectId)),
  hours: z
    .string({ message: Messages.required(activityFields.hours) })
    .min(activityRules.hours.minLength!, Messages.required(activityFields.hours))
    .refine(
      (val) => {
        const num = parseFloat(val);

        return !isNaN(num) && num > 0;
      },
      Messages.positive(activityFields.hours)
    )
    .refine(
      (val) => {
        const num = parseFloat(val);

        return num <= activityRules.hours.max!;
      },
      Messages.max(activityFields.hours, activityRules.hours.max!)
    ),
  description: z
    .string({ message: Messages.required(activityFields.description) })
    .min(activityRules.description.minLength!, Messages.required(activityFields.description))
    .max(activityRules.description.maxLength!, Messages.maxLength(activityFields.description, activityRules.description.maxLength!)),
});

export const reportFormSchema = z.object({
  date: z
    .string({ message: Messages.required(timeEntryFields.date) })
    .min(timeEntryRules.date.minLength!, Messages.required(timeEntryFields.date)),
  activities: z
    .array(activitySchema)
    .min(MIN_REQUIRED_LENGTH, Messages.atLeastOne("activity"))
    .refine(
      (activities) => {
        const totalHours = activities.reduce(
          (sum, a) => sum + (parseFloat(a.hours) || 0),
          0
        );

        return totalHours <= 24;
      },
      { message: Messages.totalExceedsLimit(timeEntryFields.hours, 24) }
    ),
});

export type ActivityFormValues = z.infer<typeof activitySchema>;
export type ReportFormValues = z.infer<typeof reportFormSchema>;
