"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type KeyboardEvent,
  type ClipboardEvent,
} from "react";
import { ui, type Locale } from "@/data/i18n";

type DateInputProps = {
  day: string;
  month: string;
  year: string;
  onChange: (field: "day" | "month" | "year", value: string) => void;
  error?: string | null;
  locale: Locale;
};

export function DateInput({ day, month, year, onChange, error, locale }: DateInputProps) {
  const dayRef = useRef<HTMLInputElement>(null);
  const monthRef = useRef<HTMLInputElement>(null);
  const yearRef = useRef<HTMLInputElement>(null);
  const copy = ui[locale];

  const handleKeyDown = (
    field: "day" | "month" | "year",
    e: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && e.currentTarget.value === "") {
      if (field === "month") dayRef.current?.focus();
      if (field === "year") monthRef.current?.focus();
    }
    if (e.key === "ArrowRight" && e.currentTarget.selectionStart === e.currentTarget.value.length) {
      if (field === "day") monthRef.current?.focus();
      if (field === "month") yearRef.current?.focus();
    }
    if (e.key === "ArrowLeft" && e.currentTarget.selectionStart === 0) {
      if (field === "month") dayRef.current?.focus();
      if (field === "year") monthRef.current?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData("text").trim();
    const match = text.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/);
    if (match) {
      e.preventDefault();
      onChange("day", match[1].padStart(2, "0"));
      onChange("month", match[2].padStart(2, "0"));
      onChange("year", match[3]);
      yearRef.current?.focus();
    }
  };

  const handleDayChange = useCallback(
    (value: string) => {
      const digits = value.replace(/\D/g, "").slice(0, 2);
      onChange("day", digits);
      if (digits.length === 2) monthRef.current?.focus();
    },
    [onChange],
  );

  const handleMonthChange = useCallback(
    (value: string) => {
      const digits = value.replace(/\D/g, "").slice(0, 2);
      onChange("month", digits);
      if (digits.length === 2) yearRef.current?.focus();
    },
    [onChange],
  );

  const handleYearChange = useCallback(
    (value: string) => {
      const digits = value.replace(/\D/g, "").slice(0, 4);
      onChange("year", digits);
    },
    [onChange],
  );

  useEffect(() => {
    dayRef.current?.focus();
  }, []);

  return (
    <div className="date-input">
      <div className="date-input__fields" role="group" aria-label={copy.headline}>
        <label className="date-input__field">
          <span className="label-caps">{copy.dayLabel}</span>
          <input
            ref={dayRef}
            type="text"
            inputMode="numeric"
            autoComplete="bday-day"
            placeholder="DD"
            maxLength={2}
            value={day}
            onChange={(e) => handleDayChange(e.target.value)}
            onKeyDown={(e) => handleKeyDown("day", e)}
            onPaste={handlePaste}
            aria-invalid={!!error}
            className="date-input__control"
          />
        </label>
        <span className="date-input__sep" aria-hidden="true">
          /
        </span>
        <label className="date-input__field">
          <span className="label-caps">{copy.monthLabel}</span>
          <input
            ref={monthRef}
            type="text"
            inputMode="numeric"
            autoComplete="bday-month"
            placeholder="MM"
            maxLength={2}
            value={month}
            onChange={(e) => handleMonthChange(e.target.value)}
            onKeyDown={(e) => handleKeyDown("month", e)}
            onPaste={handlePaste}
            aria-invalid={!!error}
            className="date-input__control"
          />
        </label>
        <span className="date-input__sep" aria-hidden="true">
          /
        </span>
        <label className="date-input__field date-input__field--year">
          <span className="label-caps">{copy.yearLabel}</span>
          <input
            ref={yearRef}
            type="text"
            inputMode="numeric"
            autoComplete="bday-year"
            placeholder="YYYY"
            maxLength={4}
            value={year}
            onChange={(e) => handleYearChange(e.target.value)}
            onKeyDown={(e) => handleKeyDown("year", e)}
            onPaste={handlePaste}
            aria-invalid={!!error}
            className="date-input__control"
          />
        </label>
      </div>
      {error && (
        <p className="date-input__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
