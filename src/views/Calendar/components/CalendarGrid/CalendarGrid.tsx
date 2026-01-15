"use client";

import { FC } from "react";
import { WEEKDAYS } from "@common/constants";
import { Text } from "@/components/ui/typography";
import { CalendarCell } from "./CalendarCell";
import { CalendarGridProps } from "./interfaces";

export const CalendarGrid: FC<CalendarGridProps> = (props) => {
  const { calendarMonth, selectedProjectId, onDayClick } = props;

  return (
    <section
      className="border border-border rounded-lg overflow-hidden"
      role="grid"
      aria-label="Calendar grid"
    >
      <header
        className="grid grid-cols-7 bg-muted"
        role="row"
        aria-label="Days of week"
      >
        {WEEKDAYS.map((day) => (
          <abbr
            key={day}
            title={day}
            className="p-1 sm:p-2 text-center border-b border-border no-underline"
            role="columnheader"
          >
            <Text variant="muted" as="span" className="text-xs sm:text-sm font-medium">
              <span className="hidden sm:inline">{day}</span>
              <span className="sm:hidden">{day.charAt(0)}</span>
            </Text>
          </abbr>
        ))}
      </header>

      <div className="grid grid-cols-7" role="rowgroup">
        {calendarMonth.days.map((day, index) => (
          <CalendarCell
            key={`${day.dateString}-${index}`}
            day={day}
            selectedProjectId={selectedProjectId}
            onClick={() => onDayClick(day)}
          />
        ))}
      </div>
    </section>
  );
};
