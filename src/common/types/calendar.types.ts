import { TimeEntry } from "./entity.types";
import { Leave } from "./leave.types";

export interface CalendarDay {
  date: Date;
  dateString: string;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
  entries: TimeEntry[];
  totalHours: number;
  leave: Leave | null;
}

export interface CalendarMonth {
  year: number;
  month: number;
  days: CalendarDay[];
  totalWorkingDays: number;
  daysWithEntries: number;
}

export interface ActivityFormItem {
  id: string;
  taskName: string;
  projectId: string;
  hours: string;
  description: string;
}
