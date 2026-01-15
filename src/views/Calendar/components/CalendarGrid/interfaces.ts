import { CalendarMonth, CalendarDay } from "@common/types";

export interface CalendarGridProps {
  calendarMonth: CalendarMonth;
  selectedProjectId: number | null;
  onDayClick: (day: CalendarDay) => void;
}

export interface CalendarCellProps {
  day: CalendarDay;
  selectedProjectId: number | null;
  onClick: () => void;
}
