"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ui, type Locale } from "@/data/i18n";
import type { CalculationProfile } from "@/lib/numerology";

type CalculationStageProps = {
  profile: CalculationProfile;
  locale: Locale;
  onComplete: () => void;
};

export function CalculationStage({ profile, locale, onComplete }: CalculationStageProps) {
  const copy = ui[locale];
  const reduceMotion = useReducedMotion();
  const [messageIndex, setMessageIndex] = useState(0);
  const [phase, setPhase] = useState<"digits" | "sum" | "reduce" | "done">("digits");
  const [visibleDigits, setVisibleDigits] = useState(0);
  const [showSum, setShowSum] = useState(false);
  const [showSteps, setShowSteps] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((i) => (i + 1) % copy.calcMessages.length);
    }, 900);
    return () => clearInterval(interval);
  }, [copy.calcMessages.length]);

  useEffect(() => {
    if (reduceMotion) {
      const timer = window.setTimeout(() => {
        setVisibleDigits(profile.digits.length);
        setShowSum(true);
        setShowSteps(true);
        setPhase("done");
        window.setTimeout(onComplete, 800);
      }, 0);
      return () => window.clearTimeout(timer);
    }

    const digitTimers: number[] = [];
    profile.digits.forEach((_, index) => {
      digitTimers.push(
        window.setTimeout(() => {
          setVisibleDigits(index + 1);
          if (index === profile.digits.length - 1) {
            window.setTimeout(() => {
              setPhase("sum");
              setShowSum(true);
              window.setTimeout(() => {
                setPhase("reduce");
                setShowSteps(true);
                window.setTimeout(() => {
                  setPhase("done");
                  onComplete();
                }, 700);
              }, 600);
            }, 300);
          }
        }, 80 * (index + 1)),
      );
    });

    return () => digitTimers.forEach((timer) => window.clearTimeout(timer));
  }, [profile, onComplete, reduceMotion]);

  return (
    <motion.section
      className="calc-stage"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      aria-live="polite"
      aria-busy={phase !== "done"}
    >
      <p className="calc-stage__message label-caps">{copy.calcMessages[messageIndex]}</p>

      <div className="calc-stage__digits">
        {profile.digits.map((digit, index) => (
          <motion.span
            key={`${digit}-${index}`}
            className="calc-stage__digit"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={
              index < visibleDigits
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {index < visibleDigits ? digit : "·"}
          </motion.span>
        ))}
      </div>

      {showSum && (
        <motion.div
          className="calc-stage__sum"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="label-caps">{locale === "id" ? "Jumlah" : "Sum"}</span>
          <span className="calc-stage__sum-value">{profile.influenceNumber}</span>
        </motion.div>
      )}

      {showSteps && profile.steps.length > 1 && (
        <motion.div
          className="calc-stage__reduce"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {profile.steps.slice(1).map((step, index) => (
            <motion.span
              key={step}
              className="calc-stage__step"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {step}
            </motion.span>
          ))}
        </motion.div>
      )}
    </motion.section>
  );
}
