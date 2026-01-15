import { Project, TimeEntryCreateDto } from "@common/types";
import { FormType } from "./types";

interface BaseFormProps {
  formType: FormType;
}

export interface LoginFormProps extends BaseFormProps {
  formType: "login";
  onSuccess?: () => void;
}

export interface RegisterFormProps extends BaseFormProps {
  formType: "register";
  onSuccess?: (message: string) => void;
}

export interface TimeEntryFormProps extends BaseFormProps {
  formType: "timeEntry";
  projects: Project[];
  onSubmit: (entry: TimeEntryCreateDto) => Promise<void>;
  isSubmitting?: boolean;
}

export interface ReportFormProps extends BaseFormProps {
  formType: "report";
  defaultDate?: string;
  projects: Project[];
  onSubmit: (entries: TimeEntryCreateDto[]) => Promise<void>;
  onSuccess?: () => void;
  isSubmitting?: boolean;
}

export type FormProps = LoginFormProps | RegisterFormProps | TimeEntryFormProps | ReportFormProps;
