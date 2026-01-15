import { UserField } from "./user.enums";

export const userFieldNames: Record<UserField, string> = {
  [UserField.Email]: "Email",
  [UserField.Password]: "Password",
  [UserField.ConfirmPassword]: "Confirm password",
  [UserField.FirstName]: "First name",
  [UserField.LastName]: "Last name",
};
