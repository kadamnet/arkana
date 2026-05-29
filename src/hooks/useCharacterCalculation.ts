"use client";

import { useCallback, useState } from "react";
import { BirthDateValidationError, calculateProfile, type CalculationProfile } from "@/lib/numerology";

export type AppStage = "hero" | "calculating" | "result";

export function useCharacterCalculation() {
  const [stage, setStage] = useState<AppStage>("hero");
  const [profile, setProfile] = useState<CalculationProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback((day: string, month: string, year: string) => {
    try {
      setError(null);
      const result = calculateProfile(day, month, year);
      setProfile(result);
      setStage("calculating");
      return true;
    } catch (err) {
      const message =
        err instanceof BirthDateValidationError ? err.message : "Invalid date";
      setError(message);
      return false;
    }
  }, []);

  const completeCalculation = useCallback(() => {
    setStage("result");
  }, []);

  const reset = useCallback(() => {
    setStage("hero");
    setProfile(null);
    setError(null);
  }, []);

  return {
    stage,
    profile,
    error,
    submit,
    completeCalculation,
    reset,
    setError,
  };
}
