import { z } from "zod";
import { LeaveType } from "@common/types";
import { Messages } from "@common/constants";
import { FieldNames, Validation, LeaveField } from "@common/validation";

const rules = {
  startDate: Validation.leave(LeaveField.StartDate),
  endDate: Validation.leave(LeaveField.EndDate),
  reason: Validation.leave(LeaveField.Reason),
};

const fields = {
  type: FieldNames.leave(LeaveField.Type),
  startDate: FieldNames.leave(LeaveField.StartDate),
  endDate: FieldNames.leave(LeaveField.EndDate),
  reason: FieldNames.leave(LeaveField.Reason),
};

export const createLeaveSchema = z
  .object({
    type: z.enum(LeaveType, {
      message: Messages.required(fields.type),
    }),
    startDate: z
      .string({ message: Messages.required(fields.startDate) })
      .min(rules.startDate.minLength!, Messages.required(fields.startDate)),
    endDate: z
      .string({ message: Messages.required(fields.endDate) })
      .min(rules.endDate.minLength!, Messages.required(fields.endDate)),
    reason: z
      .string()
      .max(rules.reason.maxLength!, Messages.maxLength(fields.reason, rules.reason.maxLength!))
      .optional(),
  })
  .refine(
    (data) => {
      if (!data.startDate || !data.endDate) {
        return true;
      }

      return new Date(data.endDate) >= new Date(data.startDate);
    },
    {
      message: Messages.dateRange(fields.startDate, fields.endDate),
      path: ["endDate"],
    }
  );

export type CreateLeaveFormValues = z.infer<typeof createLeaveSchema>;
