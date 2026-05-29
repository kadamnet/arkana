"use client";

import { ui, type Locale } from "@/data/i18n";

type Phase2StubProps = {
  locale: Locale;
};

export function Phase2Stub({ locale }: Phase2StubProps) {
  const copy = ui[locale];

  return (
    <section className="phase2" aria-label="Coming soon features">
      <div className="phase2__card phase2__card--disabled">
        <h3 className="label-caps">{copy.chemistry}</h3>
        <p>{copy.chemistrySoon}</p>
      </div>
      <div className="phase2__card phase2__card--disabled">
        <h3 className="label-caps">{copy.dailyInsight}</h3>
        <p>{copy.dailySoon}</p>
      </div>
      <div className="phase2__card phase2__card--disabled">
        <h3 className="label-caps">{copy.exportCard}</h3>
        <p>{copy.exportSoon}</p>
      </div>
    </section>
  );
}
