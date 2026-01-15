"use client";

import { useState, useEffect, useCallback } from "react";
import {
  GroupedEntriesResponse,
  TimeEntryCreateDto,
  TimeEntry,
  ApiError,
} from "@common/types";
import { timeEntriesService } from "@services/index";

interface UseTimeEntriesResult {
  data: GroupedEntriesResponse | null;
  isLoading: boolean;
  error: ApiError | null;
  refetch: () => Promise<void>;
  createEntry: (entry: TimeEntryCreateDto) => Promise<TimeEntry>;
  deleteEntry: (id: number) => Promise<void>;
}

export function useTimeEntries(): UseTimeEntriesResult {
  const [data, setData] = useState<GroupedEntriesResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);

  const fetchEntries = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await timeEntriesService.getGrouped();
      setData(response);
    } catch (err) {
      setError(err as ApiError);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const createEntry = useCallback(
    async (entry: TimeEntryCreateDto): Promise<TimeEntry> => {
      const newEntry = await timeEntriesService.create(entry);
      await fetchEntries();

      return newEntry;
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
    data,
    isLoading,
    error,
    refetch: fetchEntries,
    createEntry,
    deleteEntry,
  };
}
