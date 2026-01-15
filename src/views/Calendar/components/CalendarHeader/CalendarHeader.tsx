"use client";

import { FC } from "react";
import { ChevronLeft, ChevronRight, Plus, Calendar, Stethoscope, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/components/ui/typography";
import { MONTHS } from "@common/constants";
import { CalendarHeaderProps } from "./interfaces";

export const CalendarHeader: FC<CalendarHeaderProps> = (props) => {
  const {
    year,
    month,
    daysWorked,
    totalWorkingDays,
    onPreviousMonth,
    onNextMonth,
    onAddReport,
    onAddDayOff,
    onAddSickLeave,
    onLogout,
  } = props;

  const monthName = MONTHS[month];

  return (
    <header className="flex flex-col gap-4 mb-6 sm:flex-row sm:items-center sm:justify-between">
      <nav className="flex items-center gap-2 sm:gap-4" aria-label="Month navigation">
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={onPreviousMonth}
            aria-label="Previous month"
            className="h-8 w-8 sm:h-10 sm:w-10"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </Button>

          <Heading
            level="h2"
            as="h1"
            className="min-w-[140px] sm:min-w-[180px] text-center text-lg sm:text-xl"
          >
            <time dateTime={`${year}-${String(month + 1).padStart(2, "0")}`}>
              {monthName} {year}
            </time>
          </Heading>

          <Button
            variant="ghost"
            size="icon"
            onClick={onNextMonth}
            aria-label="Next month"
            className="h-8 w-8 sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </Button>
        </div>

        <Text variant="muted" as="span" className="hidden sm:block">
          Days Worked:{" "}
          <Text variant="default" as="span" className="font-medium">
            {daysWorked}/{totalWorkingDays}
          </Text>
        </Text>
      </nav>

      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap" role="toolbar" aria-label="Calendar actions">
        <Text variant="muted" as="span" className="sm:hidden mr-auto">
          Days:{" "}
          <Text variant="default" as="span" className="font-medium">
            {daysWorked}/{totalWorkingDays}
          </Text>
        </Text>

        <Button
          onClick={onAddReport}
          size="sm"
          className="flex-1 sm:flex-none"
        >
          <Plus className="h-4 w-4 mr-1" aria-hidden="true" />
          <span className="hidden xs:inline">Add</span> Report
        </Button>

        <Button
          onClick={onAddDayOff}
          variant="outline"
          size="sm"
          className="flex-1 sm:flex-none"
        >
          <Calendar className="h-4 w-4 mr-1" aria-hidden="true" />
          <span className="hidden sm:inline">Day Off</span>
          <span className="sm:hidden">Off</span>
        </Button>

        <Button
          onClick={onAddSickLeave}
          variant="outline"
          size="sm"
          className="flex-1 sm:flex-none"
        >
          <Stethoscope className="h-4 w-4 mr-1" aria-hidden="true" />
          <span className="hidden sm:inline">Sick Leave</span>
          <span className="sm:hidden">Sick</span>
        </Button>

        <Button
          onClick={onLogout}
          variant="ghost"
          size="sm"
          className="ml-2"
          aria-label="Logout"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline ml-1">Logout</span>
        </Button>
      </div>
    </header>
  );
};
