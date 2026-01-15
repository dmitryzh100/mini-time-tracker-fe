export enum LeaveType {
  SICK_LEAVE = "SICK_LEAVE",
  DAY_OFF = "DAY_OFF",
}

export interface LeaveAttachment {
  id: number;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  createdAt: string;
}

export interface Leave {
  id: number;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string | null;
  userId: number;
  attachments: LeaveAttachment[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateLeaveDto {
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason?: string;
}

export interface UpdateLeaveDto {
  type?: LeaveType;
  startDate?: string;
  endDate?: string;
  reason?: string;
}
