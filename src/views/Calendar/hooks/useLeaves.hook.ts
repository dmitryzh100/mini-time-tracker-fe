"use client";

import { useState, useEffect, useCallback } from "react";
import { Leave, CreateLeaveDto, ApiError } from "@common/types";
import { leavesService } from "@services/index";

interface UseLeavesOptions {
  enabled?: boolean;
}

interface UseLeavesResult {
  leaves: Leave[];
  isLoading: boolean;
  error: ApiError | null;
  refetch: () => Promise<void>;
  createLeave: (data: CreateLeaveDto, files?: File[]) => Promise<Leave>;
  deleteLeave: (id: number) => Promise<void>;
}

export function useLeaves(options: UseLeavesOptions = {}): UseLeavesResult {
  const { enabled = true } = options;
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [isLoading, setIsLoading] = useState(enabled);
  const [error, setError] = useState<ApiError | null>(null);

  const fetchLeaves = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await leavesService.getAll();
      setLeaves(data);
    } catch (err) {
      setError(err as ApiError);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (enabled) {
      fetchLeaves();
    }
  }, [enabled, fetchLeaves]);

  const createLeave = useCallback(
    async (data: CreateLeaveDto, files?: File[]): Promise<Leave> => {
      const newLeave = await leavesService.create(data, files);
      await fetchLeaves();

      return newLeave;
    },
    [fetchLeaves]
  );

  const deleteLeave = useCallback(
    async (id: number): Promise<void> => {
      await leavesService.remove(id);
      await fetchLeaves();
    },
    [fetchLeaves]
  );

  return {
    leaves,
    isLoading,
    error,
    refetch: fetchLeaves,
    createLeave,
    deleteLeave,
  };
}
