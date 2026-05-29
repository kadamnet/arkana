"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ui, type Locale } from "@/data/i18n";

type BreakdownTimelineProps = {
  dayNumber: number;
  monthNumber: number;
  yearNumber: number;
  locale: Locale;
};

export function BreakdownTimeline({
  dayNumber,
  monthNumber,
  yearNumber,
  locale,
}: BreakdownTimelineProps) {
  const copy = ui[locale];
  const [open, setOpen] = useState(false);

  const items = [
    { label: copy.dayNumber, value: dayNumber },
    { label: copy.monthNumber, value: monthNumber },
    { label: copy.yearNumber, value: yearNumber },
  ];

  return (
    <div className="breakdown">
      <button
        type="button"
        className="breakdown__trigger"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="label-caps">{copy.breakdown}</span>
        <span className="breakdown__icon" aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="breakdown__content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="breakdown__timeline">
              {items.map((item, index) => (
                <div key={item.label} className="breakdown__item">
                  <div className="breakdown__line">
                    <span className="breakdown__dot" />
                    {index < items.length - 1 && <span className="breakdown__connector" />}
                  </div>
                  <div className="breakdown__meta">
                    <span className="label-caps">{item.label}</span>
                    <span className="breakdown__value">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
