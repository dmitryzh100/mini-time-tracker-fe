import {
  Leave,
  LeaveType,
  CreateLeaveDto,
  Project,
  TimeEntry,
  TimeEntryCreateDto,
  TimeEntryUpdateDto,
} from "@common/types";
import { DialogType } from "./types";

interface BaseDialogProps {
  dialogType: DialogType;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export interface LeaveDialogProps extends BaseDialogProps {
  dialogType: "leave";
  leaveType: LeaveType;
  onSubmit: (data: CreateLeaveDto, files?: File[]) => Promise<void>;
}

export interface ReportDialogProps extends BaseDialogProps {
  dialogType: "report";
  defaultDate?: string;
  projects: Project[];
  onSubmit: (entries: TimeEntryCreateDto[]) => Promise<void>;
}

export interface EditEntryDialogProps extends BaseDialogProps {
  dialogType: "editEntry";
  entry: TimeEntry;
  projects: Project[];
  onSubmit: (id: number, data: TimeEntryUpdateDto) => Promise<void>;
}

export interface LeaveDetailsDialogProps extends BaseDialogProps {
  dialogType: "leaveDetails";
  leave: Leave;
  onCancel: (id: number) => Promise<void>;
}

export type AppDialogProps =
  | LeaveDialogProps
  | ReportDialogProps
  | EditEntryDialogProps
  | LeaveDetailsDialogProps;
