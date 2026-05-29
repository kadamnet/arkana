"use client";

import { AnimatePresence } from "framer-motion";
import { CalculationStage } from "@/components/CalculationStage";
import { HeroSection } from "@/components/HeroSection";
import { Phase2Stub } from "@/components/Phase2Stub";
import { ResultReveal } from "@/components/ResultReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { useApp } from "@/context/AppContext";
import { useCharacterCalculation } from "@/hooks/useCharacterCalculation";

export function BirthCharacterApp() {
  const { locale } = useApp();
  const { stage, profile, error, submit, completeCalculation, reset } =
    useCharacterCalculation();

  const handleSubmit = (day: string, month: string, year: string) => {
    return submit(day, month, year);
  };

  return (
    <div className="app-shell">
      <div className="noise" aria-hidden="true" />

      <main className="app-main">
        <AnimatePresence mode="wait">
          {stage === "hero" && (
            <HeroSection
              key="hero"
              onSubmit={handleSubmit}
              error={error}
            />
          )}

          {stage === "calculating" && profile && (
            <CalculationStage
              key="calc"
              profile={profile}
              locale={locale}
              onComplete={completeCalculation}
            />
          )}

          {stage === "result" && profile && (
            <div key="result" className="result-wrap">
              <ResultReveal profile={profile} locale={locale} onReset={reset} />
              <Phase2Stub locale={locale} />
            </div>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter />
    </div>
  );
}
