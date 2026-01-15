"use client";

import { useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useRequireAuth } from "@common/hooks";
import { ROUTES } from "@common/constants";
import {
  CalendarDay,
  Leave,
  TimeEntry,
  TimeEntryCreateDto,
  TimeEntryUpdateDto,
  LeaveType,
  CreateLeaveDto,
} from "@common/types";
import { useAuth } from "@/providers";
import { useProjects } from "@views/Home/hooks";
import { AppDialog } from "@/components/dialogs/AppDialog";
import {
  CalendarHeader,
  CalendarGrid,
  ProjectFilter,
  DayDetailsPopover,
} from "./components";
import { useMonthNavigation, useCalendarData, useLeaves } from "./hooks";

export function CalendarPage(): React.ReactElement {
  const router = useRouter();
  const { signOut } = useAuth();
  const { isLoading: isAuthLoading, isAuthenticated } = useRequireAuth();
  const { year, month, goToPreviousMonth, goToNextMonth } = useMonthNavigation();
  const { projects, isLoading: isProjectsLoading } = useProjects({ enabled: isAuthenticated });
  const { leaves, isLoading: isLeavesLoading, createLeave, deleteLeave } = useLeaves({ enabled: isAuthenticated });
  const {
    calendarMonth,
    isLoading: isEntriesLoading,
    createEntries,
    updateEntry,
    deleteEntry,
  } = useCalendarData(year, month, leaves, { enabled: isAuthenticated });

  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | undefined>(undefined);
  const [selectedDayString, setSelectedDayString] = useState<string | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isLeaveDialogOpen, setIsLeaveDialogOpen] = useState(false);
  const [selectedLeaveType, setSelectedLeaveType] = useState<LeaveType>(LeaveType.DAY_OFF);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<TimeEntry | null>(null);
  const [isLeaveDetailsDialogOpen, setIsLeaveDetailsDialogOpen] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState<Leave | null>(null);

  const selectedDay = useMemo((): CalendarDay | null => {
    if (!selectedDayString || !calendarMonth) {
      return null;
    }

    return calendarMonth.days.find((d) => d.dateString === selectedDayString) || null;
  }, [selectedDayString, calendarMonth]);

  const handleDayClick = useCallback((day: CalendarDay): void => {
    if (day.leave) {
      setSelectedLeave(day.leave);
      setIsLeaveDetailsDialogOpen(true);

      return;
    }

    if (day.entries.length > 0) {
      setSelectedDayString(day.dateString);
      setIsDetailsOpen(true);
    } else {
      setSelectedDate(day.dateString);
      setIsAddDialogOpen(true);
    }
  }, []);

  const handleAddReport = useCallback((): void => {
    setSelectedDate(undefined);
    setIsAddDialogOpen(true);
  }, []);

  const handleAddDayOff = useCallback((): void => {
    setSelectedLeaveType(LeaveType.DAY_OFF);
    setIsLeaveDialogOpen(true);
  }, []);

  const handleAddSickLeave = useCallback((): void => {
    setSelectedLeaveType(LeaveType.SICK_LEAVE);
    setIsLeaveDialogOpen(true);
  }, []);

  const handleSubmitReport = useCallback(
    async (entries: TimeEntryCreateDto[]): Promise<void> => {
      await createEntries(entries);
    },
    [createEntries]
  );

  const handleSubmitLeave = useCallback(
    async (data: CreateLeaveDto, files?: File[]): Promise<void> => {
      await createLeave(data, files);
    },
    [createLeave]
  );

  const handleEditEntry = useCallback((entry: TimeEntry): void => {
    setEditingEntry(entry);
    setIsDetailsOpen(false);
    setIsEditDialogOpen(true);
  }, []);

  const handleUpdateEntry = useCallback(
    async (id: number, data: TimeEntryUpdateDto): Promise<void> => {
      await updateEntry(id, data);
    },
    [updateEntry]
  );

  const handleDeleteEntry = useCallback(
    async (id: number): Promise<void> => {
      await deleteEntry(id);
    },
    [deleteEntry]
  );

  const handleAddEntryFromDetails = useCallback((): void => {
    if (selectedDay) {
      setSelectedDate(selectedDay.dateString);
      setIsAddDialogOpen(true);
    }
  }, [selectedDay]);

  const handleLogout = useCallback(async (): Promise<void> => {
    await signOut();
    router.push(ROUTES.LOGIN);
  }, [signOut, router]);

  const handleCancelLeave = useCallback(
    async (id: number): Promise<void> => {
      await deleteLeave(id);
    },
    [deleteLeave]
  );

  if (isAuthLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const isLoading = isProjectsLoading || isEntriesLoading || isLeavesLoading;

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto py-4 px-3 sm:py-6 sm:px-4 lg:px-8">
        <CalendarHeader
          year={year}
          month={month}
          daysWorked={calendarMonth?.daysWithEntries ?? 0}
          totalWorkingDays={calendarMonth?.totalWorkingDays ?? 0}
          onPreviousMonth={goToPreviousMonth}
          onNextMonth={goToNextMonth}
          onAddReport={handleAddReport}
          onAddDayOff={handleAddDayOff}
          onAddSickLeave={handleAddSickLeave}
          onLogout={handleLogout}
        />

        <ProjectFilter
          projects={projects}
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
          isLoading={isProjectsLoading}
        />

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : calendarMonth ? (
          <CalendarGrid
            calendarMonth={calendarMonth}
            selectedProjectId={selectedProjectId}
            onDayClick={handleDayClick}
          />
        ) : null}

        <AppDialog
          dialogType="report"
          open={isAddDialogOpen}
          onOpenChange={setIsAddDialogOpen}
          defaultDate={selectedDate}
          projects={projects}
          onSubmit={handleSubmitReport}
        />

        <DayDetailsPopover
          day={selectedDay}
          open={isDetailsOpen}
          onOpenChange={setIsDetailsOpen}
          selectedProjectId={selectedProjectId}
          onEditEntry={handleEditEntry}
          onDeleteEntry={handleDeleteEntry}
          onAddEntry={handleAddEntryFromDetails}
        />

        <AppDialog
          dialogType="leave"
          open={isLeaveDialogOpen}
          onOpenChange={setIsLeaveDialogOpen}
          leaveType={selectedLeaveType}
          onSubmit={handleSubmitLeave}
        />

        {editingEntry && (
          <AppDialog
            dialogType="editEntry"
            open={isEditDialogOpen}
            onOpenChange={setIsEditDialogOpen}
            entry={editingEntry}
            projects={projects}
            onSubmit={handleUpdateEntry}
          />
        )}

        {selectedLeave && (
          <AppDialog
            dialogType="leaveDetails"
            open={isLeaveDetailsDialogOpen}
            onOpenChange={setIsLeaveDetailsDialogOpen}
            leave={selectedLeave}
            onCancel={handleCancelLeave}
          />
        )}
      </div>
    </main>
  );
}
