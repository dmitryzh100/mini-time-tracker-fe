import { ReactElement } from "react";

export enum VerificationStatus {
  Loading = "loading",
  Success = "success",
  Error = "error",
}

export interface StatusContent {
  icon: ReactElement;
  title: string;
  description: string;
  navigation: ReactElement | null;
}

export type StatusContentResolver = (errorMessage: string) => StatusContent;
