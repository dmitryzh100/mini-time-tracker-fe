"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/providers";
import { ROUTES } from "@common/constants";

interface UseRequireAuthResult {
  isLoading: boolean;
  isAuthenticated: boolean;
}

export function useRequireAuth(): UseRequireAuthResult {
  const { isLoading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(ROUTES.LOGIN);
    }
  }, [isLoading, isAuthenticated, router]);

  return { isLoading, isAuthenticated };
}
