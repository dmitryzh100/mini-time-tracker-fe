"use client";

import { FC } from "react";
import { Stethoscope, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { TimeEntry, LeaveType } from "@common/types";
import { filterEntriesByProject, calculateFilteredTotalHours } from "@common/utils";
import { Text } from "@/components/ui/typography";
import { CalendarCellProps } from "./interfaces";

export const CalendarCell: FC<CalendarCellProps> = (props) => {
  const { day, selectedProjectId, onClick } = props;

  const filteredEntries = filterEntriesByProject(day.entries, selectedProjectId);
  const filteredTotalHours = calculateFilteredTotalHours(day.entries, selectedProjectId);
  const hasEntries = !!filteredEntries.length;
  const hasLeave = day.leave !== null;
  const isSickLeave = day.leave?.type === LeaveType.SICK_LEAVE;
  const dayNumber = day.date.getDate();

  const ariaLabel = (() => {
    const parts = [`${day.date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`];

    if (hasLeave) {
      parts.push(isSickLeave ? "Sick Leave" : "Day Off");
    }

    if (hasEntries && !hasLeave) {
      parts.push(`${filteredEntries.length} time entries, ${filteredTotalHours} hours total`);
    }

    return parts.join(", ");
  })();

  return (
    <button
      type="button"
      onClick={onClick}
      role="gridcell"
      aria-label={ariaLabel}
      aria-current={day.isToday ? "date" : undefined}
      className={cn(
        "relative flex flex-col p-1 sm:p-2 min-h-[60px] sm:min-h-[100px] md:min-h-[120px] border border-border text-left transition-colors",
        "hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring focus:ring-inset",
        !day.isCurrentMonth && "opacity-40 bg-muted/30",
        day.isWeekend && day.isCurrentMonth && "bg-muted/50",
        day.isToday && "ring-2 ring-primary ring-inset bg-primary/5",
        hasLeave && isSickLeave && "bg-red-50 dark:bg-red-950/20",
        hasLeave && !isSickLeave && "bg-amber-50 dark:bg-amber-950/20"
      )}
    >
      <header className="flex items-center justify-between">
        <time
          dateTime={day.dateString}
          className={cn(
            "text-xs sm:text-sm font-medium",
            day.isToday && "text-primary font-bold",
            !day.isCurrentMonth && "text-muted-foreground"
          )}
        >
          {dayNumber}
        </time>

        {hasLeave && (
          <span className="hidden sm:flex" aria-hidden="true">
            {isSickLeave ? (
              <Stethoscope className="h-3 w-3 text-red-500" />
            ) : (
              <Calendar className="h-3 w-3 text-amber-500" />
            )}
          </span>
        )}
      </header>

      {hasLeave && (
        <mark
          className={cn(
            "text-[10px] sm:text-xs rounded px-1 py-0.5 mt-1 truncate bg-transparent",
            isSickLeave
              ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
              : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
          )}
          title={day.leave?.reason || (isSickLeave ? "Sick Leave" : "Day Off")}
        >
          <span className="hidden sm:inline">
            {isSickLeave ? "Sick Leave" : "Day Off"}
          </span>

          <span className="sm:hidden">
            {isSickLeave ? "Sick" : "Off"}
          </span>
        </mark>
      )}

      {hasEntries && !hasLeave && (
        <ul className="flex-1 mt-1 overflow-hidden space-y-0.5 sm:space-y-1 list-none p-0">
          {filteredEntries.slice(0, 3).map((entry: TimeEntry) => (
            <li
              key={entry.id}
              className="text-[10px] sm:text-xs bg-primary/10 text-primary rounded px-1 py-0.5 truncate"
              title={`${entry.project.name} - ${entry.hours}h`}
            >
              <span className="hidden sm:inline">{entry.project.name} - </span>

              <span className="sm:hidden">{entry.project.name.substring(0, 8)}</span>

              <Text variant="default" as="span" className="text-inherit font-medium">
                {entry.hours}h
              </Text>
            </li>
          ))}

          {filteredEntries.length > 3 && (
            <li className="text-[10px] sm:text-xs text-muted-foreground">
              +{filteredEntries.length - 3} more
            </li>
          )}
        </ul>
      )}

      {hasEntries && !hasLeave && (
        <output className="absolute bottom-1 right-1 text-[10px] sm:text-xs font-medium text-muted-foreground">
          {filteredTotalHours}h
        </output>
      )}
    </button>
  );
};
