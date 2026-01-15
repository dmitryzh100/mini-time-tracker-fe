export interface CalendarHeaderProps {
  year: number;
  month: number;
  daysWorked: number;
  totalWorkingDays: number;
  onPreviousMonth: () => void;
  onNextMonth: () => void;
  onAddReport: () => void;
  onAddDayOff: () => void;
  onAddSickLeave: () => void;
  onLogout: () => void;
}
