"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import {
  GroupedEntriesResponse,
  TimeEntryCreateDto,
  TimeEntryUpdateDto,
  TimeEntry,
  ApiError,
  CalendarMonth,
  Leave,
} from "@common/types";
import { buildCalendarMonth } from "@common/utils";
import { timeEntriesService } from "@services/index";

interface UseCalendarDataOptions {
  enabled?: boolean;
}

interface UseCalendarDataResult {
  calendarMonth: CalendarMonth | null;
  isLoading: boolean;
  error: ApiError | null;
  refetch: () => Promise<void>;
  createEntry: (entry: TimeEntryCreateDto) => Promise<TimeEntry>;
  createEntries: (entries: TimeEntryCreateDto[]) => Promise<TimeEntry[]>;
  updateEntry: (id: number, data: TimeEntryUpdateDto) => Promise<TimeEntry>;
  deleteEntry: (id: number) => Promise<void>;
}

export function useCalendarData(
  year: number,
  month: number,
  leaves: Leave[] = [],
  options: UseCalendarDataOptions = {}
): UseCalendarDataResult {
  const { enabled = true } = options;
  const [data, setData] = useState<GroupedEntriesResponse | null>(null);
  const [isLoading, setIsLoading] = useState(enabled);
  const [error, setError] = useState<ApiError | null>(null);
  const [dataVersion, setDataVersion] = useState(0);

  const fetchEntries = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await timeEntriesService.getGrouped();
      setData(response);
      setDataVersion((prev) => prev + 1);
    } catch (err) {
      setError(err as ApiError);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (enabled) {
      fetchEntries();
    }
  }, [enabled, fetchEntries]);

  const calendarMonth = useMemo((): CalendarMonth | null => {
    if (!data) {
      return null;
    }

    return buildCalendarMonth(year, month, data.groupedEntries, leaves);
  }, [data, year, month, leaves, dataVersion]);

  const createEntry = useCallback(
    async (entry: TimeEntryCreateDto): Promise<TimeEntry> => {
      const newEntry = await timeEntriesService.create(entry);
      await fetchEntries();

      return newEntry;
    },
    [fetchEntries]
  );

  const createEntries = useCallback(
    async (entries: TimeEntryCreateDto[]): Promise<TimeEntry[]> => {
      const createdEntries: TimeEntry[] = [];

      for (const entry of entries) {
        const newEntry = await timeEntriesService.create(entry);
        createdEntries.push(newEntry);
      }

      await fetchEntries();

      return createdEntries;
    },
    [fetchEntries]
  );

  const updateEntry = useCallback(
    async (id: number, entryData: TimeEntryUpdateDto): Promise<TimeEntry> => {
      const updatedEntry = await timeEntriesService.update(id, entryData);
      await fetchEntries();

      return updatedEntry;
    },
    [fetchEntries]
  );

  const deleteEntry = useCallback(
    async (id: number): Promise<void> => {
      await timeEntriesService.remove(id);
      await fetchEntries();
    },
    [fetchEntries]
  );

  return {
    calendarMonth,
    isLoading,
    error,
    refetch: fetchEntries,
    createEntry,
    createEntries,
    updateEntry,
    deleteEntry,
  };
}
