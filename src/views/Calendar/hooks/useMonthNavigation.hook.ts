"use client";

import { useState, useCallback } from "react";

interface UseMonthNavigationResult {
  year: number;
  month: number;
  goToPreviousMonth: () => void;
  goToNextMonth: () => void;
  goToDate: (date: Date) => void;
  goToToday: () => void;
}

export function useMonthNavigation(): UseMonthNavigationResult {
  const [year, setYear] = useState(() => new Date().getFullYear());
  const [month, setMonth] = useState(() => new Date().getMonth());

  const goToPreviousMonth = useCallback((): void => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  }, [month]);

  const goToNextMonth = useCallback((): void => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  }, [month]);

  const goToDate = useCallback((date: Date): void => {
    setYear(date.getFullYear());
    setMonth(date.getMonth());
  }, []);

  const goToToday = useCallback((): void => {
    const today = new Date();
    setYear(today.getFullYear());
    setMonth(today.getMonth());
  }, []);

  return {
    year,
    month,
    goToPreviousMonth,
    goToNextMonth,
    goToDate,
    goToToday,
  };
}
