import { z } from "zod";
import { Messages, PASSWORD_REGEX } from "@common/constants";
import { FieldNames, Validation, UserField, MIN_REQUIRED_LENGTH } from "@common/validation";

const rules = {
  email: Validation.user(UserField.Email),
  password: Validation.user(UserField.Password),
  firstName: Validation.user(UserField.FirstName),
  lastName: Validation.user(UserField.LastName),
};

const fields = {
  email: FieldNames.user(UserField.Email),
  password: FieldNames.user(UserField.Password),
  confirmPassword: FieldNames.user(UserField.ConfirmPassword),
  firstName: FieldNames.user(UserField.FirstName),
  lastName: FieldNames.user(UserField.LastName),
};

export const signInSchema = z.object({
  email: z
    .string({ message: Messages.required(fields.email) })
    .min(MIN_REQUIRED_LENGTH, Messages.required(fields.email))
    .email(Messages.email(fields.email)),
  password: z
    .string({ message: Messages.required(fields.password) })
    .min(MIN_REQUIRED_LENGTH, Messages.required(fields.password)),
});

export type SignInFormValues = z.infer<typeof signInSchema>;

export const signUpSchema = z
  .object({
    email: z
      .string({ message: Messages.required(fields.email) })
      .email(Messages.email(fields.email)),
    password: z
      .string({ message: Messages.required(fields.password) })
      .min(MIN_REQUIRED_LENGTH, Messages.required(fields.password))
      .regex(PASSWORD_REGEX, Messages.passwordRequirements()),
    confirmPassword: z
      .string({ message: Messages.required(fields.confirmPassword) })
      .min(MIN_REQUIRED_LENGTH, Messages.required(fields.confirmPassword)),
    firstName: z
      .string()
      .max(rules.firstName.maxLength!, Messages.maxLength(fields.firstName, rules.firstName.maxLength!))
      .optional(),
    lastName: z
      .string()
      .max(rules.lastName.maxLength!, Messages.maxLength(fields.lastName, rules.lastName.maxLength!))
      .optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: Messages.passwordMismatch(),
    path: ["confirmPassword"],
  });

export type SignUpFormValues = z.infer<typeof signUpSchema>;

export const forgotPasswordSchema = z.object({
  email: z
    .string({ message: Messages.required(fields.email) })
    .min(MIN_REQUIRED_LENGTH, Messages.required(fields.email))
    .email(Messages.email(fields.email)),
});

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z
  .object({
    password: z
      .string({ message: Messages.required(fields.password) })
      .min(MIN_REQUIRED_LENGTH, Messages.required(fields.password))
      .regex(PASSWORD_REGEX, Messages.passwordRequirements()),
    confirmPassword: z
      .string({ message: Messages.required(fields.confirmPassword) })
      .min(MIN_REQUIRED_LENGTH, Messages.required(fields.confirmPassword)),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: Messages.passwordMismatch(),
    path: ["confirmPassword"],
  });

export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
