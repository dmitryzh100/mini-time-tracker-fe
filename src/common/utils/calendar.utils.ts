import { CalendarDay, CalendarMonth } from "../types/calendar.types";
import { GroupedEntry, TimeEntry } from "../types/entity.types";
import { Leave } from "../types/leave.types";
import { WEEKEND_DAYS } from "../constants/calendar.constants";

export function getMonthDays(year: number, month: number): Date[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const days: Date[] = [];

  const firstDayOfWeek = firstDay.getDay();

  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    days.push(new Date(year, month, -i));
  }

  for (let day = 1; day <= lastDay.getDate(); day++) {
    days.push(new Date(year, month, day));
  }

  const remainingDays = 42 - days.length;

  for (let i = 1; i <= remainingDays; i++) {
    days.push(new Date(year, month + 1, i));
  }

  return days;
}

export function formatDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function isToday(date: Date): boolean {
  const today = new Date();

  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

export function isWeekend(date: Date): boolean {
  return WEEKEND_DAYS.includes(date.getDay() as 0 | 6);
}

export function getWorkingDaysInMonth(year: number, month: number): number {
  const lastDay = new Date(year, month + 1, 0);
  let workingDays = 0;

  for (let day = 1; day <= lastDay.getDate(); day++) {
    const date = new Date(year, month, day);

    if (!isWeekend(date)) {
      workingDays++;
    }
  }

  return workingDays;
}

export function findLeaveForDate(dateString: string, leaves: Leave[]): Leave | null {
  const targetDate = new Date(dateString);

  for (const leave of leaves) {
    const startDate = new Date(leave.startDate);
    const endDate = new Date(leave.endDate);

    if (targetDate >= startDate && targetDate <= endDate) {
      return leave;
    }
  }

  return null;
}

export function buildCalendarMonth(
  year: number,
  month: number,
  groupedEntries: GroupedEntry[],
  leaves: Leave[] = []
): CalendarMonth {
  const days = getMonthDays(year, month);
  const entriesMap = new Map<string, TimeEntry[]>();
  const hoursMap = new Map<string, number>();

  groupedEntries.forEach((group) => {
    entriesMap.set(group.date, group.entries);
    hoursMap.set(group.date, group.totalHours);
  });

  let daysWithEntries = 0;

  const calendarDays: CalendarDay[] = days.map((date) => {
    const dateString = formatDateString(date);
    const entries = entriesMap.get(dateString) || [];
    const totalHours = hoursMap.get(dateString) || 0;
    const leave = findLeaveForDate(dateString, leaves);

    if (entries.length > 0 && date.getMonth() === month) {
      daysWithEntries++;
    }

    return {
      date,
      dateString,
      isCurrentMonth: date.getMonth() === month,
      isToday: isToday(date),
      isWeekend: isWeekend(date),
      entries,
      totalHours,
      leave,
    };
  });

  return {
    year,
    month,
    days: calendarDays,
    totalWorkingDays: getWorkingDaysInMonth(year, month),
    daysWithEntries,
  };
}

export function filterEntriesByProject(
  entries: TimeEntry[],
  projectId: number | null
): TimeEntry[] {
  if (projectId === null) {
    return entries;
  }

  return entries.filter((entry) => entry.projectId === projectId);
}

export function calculateFilteredTotalHours(
  entries: TimeEntry[],
  projectId: number | null
): number {
  const filtered = filterEntriesByProject(entries, projectId);

  return filtered.reduce((sum, entry) => sum + entry.hours, 0);
}
