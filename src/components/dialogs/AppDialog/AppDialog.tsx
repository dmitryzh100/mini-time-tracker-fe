"use client";

import { FC } from "react";
import { Dialog } from "@/components/ui/dialog";
import { EditEntryDialogContent } from "./EditEntryDialogContent";
import { LeaveDialogContent } from "./LeaveDialogContent";
import { ReportDialogContent } from "./ReportDialogContent";
import { DialogType } from "./types";
import {
  AppDialogProps,
  EditEntryDialogProps,
  LeaveDialogProps,
  ReportDialogProps,
} from "./interfaces";

type DialogResolver = (
  props: AppDialogProps,
  onClose: () => void
) => React.ReactElement;

const dialogResolvers: Record<DialogType, DialogResolver> = {
  leave: (props, onClose) => {
    const { leaveType, onSubmit } = props as LeaveDialogProps;

    return (
      <LeaveDialogContent
        leaveType={leaveType}
        onSubmit={onSubmit}
        onClose={onClose}
      />
    );
  },
  report: (props, onClose) => {
    const { defaultDate, projects, onSubmit } = props as ReportDialogProps;

    return (
      <ReportDialogContent
        defaultDate={defaultDate}
        projects={projects}
        onSubmit={onSubmit}
        onClose={onClose}
      />
    );
  },
  editEntry: (props, onClose) => {
    const { entry, projects, onSubmit } = props as EditEntryDialogProps;

    return (
      <EditEntryDialogContent
        entry={entry}
        projects={projects}
        onSubmit={onSubmit}
        onClose={onClose}
      />
    );
  },
};

export const AppDialog: FC<AppDialogProps> = (props) => {
  const { dialogType, open, onOpenChange } = props;

  const handleClose = (): void => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {dialogResolvers[dialogType](props, handleClose)}
    </Dialog>
  );
};
