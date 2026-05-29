"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { DateInput } from "@/components/DateInput";
import { ui } from "@/data/i18n";
import { useApp } from "@/context/AppContext";

type HeroSectionProps = {
  onSubmit: (day: string, month: string, year: string) => boolean;
  error: string | null;
};

export function HeroSection({ onSubmit, error }: HeroSectionProps) {
  const { locale } = useApp();
  const copy = ui[locale];
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const handleSubmit = () => {
    const ok = onSubmit(day.padStart(2, "0"), month.padStart(2, "0"), year);
    if (!ok && !error) {
      /* parent sets error */
    }
  };

  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <header className="hero__brand">
        <span className="hero__monogram" aria-hidden="true">
          A
        </span>
        <div>
          <p className="hero__brand-name">{copy.brand}</p>
          <p className="label-caps hero__brand-sub">{copy.brandSub}</p>
        </div>
      </header>

      <div className="hero__content">
        <h1 className="hero__headline">{copy.headline}</h1>
        <p className="hero__subhead">{copy.subhead}</p>

        <DateInput
          day={day}
          month={month}
          year={year}
          onChange={(field, value) => {
            if (field === "day") setDay(value);
            if (field === "month") setMonth(value);
            if (field === "year") setYear(value);
          }}
          error={error}
          locale={locale}
        />

        <button
          type="button"
          className="btn btn--primary hero__cta"
          onClick={handleSubmit}
          disabled={day.length < 1 || month.length < 1 || year.length !== 4}
        >
          {copy.cta}
        </button>
      </div>

      <div className="hero__accent-line" aria-hidden="true" />
    </motion.section>
  );
}
