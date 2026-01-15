"use client";

import { useState, useEffect, useCallback } from "react";
import { Project, ApiError } from "@common/types";
import { projectsService } from "@services/index";

interface UseProjectsOptions {
  enabled?: boolean;
}

interface UseProjectsResult {
  projects: Project[];
  isLoading: boolean;
  error: ApiError | null;
  refetch: () => Promise<void>;
}

export function useProjects(options: UseProjectsOptions = {}): UseProjectsResult {
  const { enabled = true } = options;
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(enabled);
  const [error, setError] = useState<ApiError | null>(null);

  const fetchProjects = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await projectsService.getAll();
      setProjects(data);
    } catch (err) {
      setError(err as ApiError);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (enabled) {
      fetchProjects();
    }
  }, [enabled, fetchProjects]);

  return {
    projects,
    isLoading,
    error,
    refetch: fetchProjects,
  };
}
