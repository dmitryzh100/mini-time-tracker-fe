"use client";

import { FC } from "react";
import { LoginFormContent } from "./LoginFormContent";
import { RegisterFormContent } from "./RegisterFormContent";
import { TimeEntryFormContent } from "./TimeEntryFormContent";
import { ReportFormContent } from "./ReportFormContent";
import { FormType } from "./types";
import {
  FormProps,
  LoginFormProps,
  RegisterFormProps,
  TimeEntryFormProps,
  ReportFormProps,
} from "./interfaces";

type FormResolver = (props: FormProps) => React.ReactElement;

const formResolvers: Record<FormType, FormResolver> = {
  login: (props) => (
    <LoginFormContent onSuccess={(props as LoginFormProps).onSuccess} />
  ),
  register: (props) => (
    <RegisterFormContent onSuccess={(props as RegisterFormProps).onSuccess} />
  ),
  timeEntry: (props) => {
    const { projects, onSubmit, isSubmitting } = props as TimeEntryFormProps;

    return (
      <TimeEntryFormContent
        projects={projects}
        onSubmit={onSubmit}
        isSubmitting={isSubmitting}
      />
    );
  },
  report: (props) => {
    const { defaultDate, projects, onSubmit, onSuccess, isSubmitting } = props as ReportFormProps;

    return (
      <ReportFormContent
        defaultDate={defaultDate}
        projects={projects}
        onSubmit={onSubmit}
        onSuccess={onSuccess}
        isSubmitting={isSubmitting}
      />
    );
  },
};

export const Form: FC<FormProps> = (props) => {
  const { formType } = props;

  return formResolvers[formType](props);
};
