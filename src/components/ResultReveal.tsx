"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getCharacter, elementLabels } from "@/data/characters";
import { formatShareText, ui, type Locale } from "@/data/i18n";
import type { CalculationProfile } from "@/lib/numerology";
import { BreakdownTimeline } from "./BreakdownTimeline";
import { CharacterSymbol } from "./CharacterSymbol";

type ResultRevealProps = {
  profile: CalculationProfile;
  locale: Locale;
  onReset: () => void;
};

export function ResultReveal({ profile, locale, onReset }: ResultRevealProps) {
  const copy = ui[locale];
  const character = getCharacter(profile.lifeNumber);
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);

  const archetype = locale === "id" ? character.archetypeId : character.archetypeEn;
  const tagline = locale === "id" ? character.taglineId : character.taglineEn;
  const description = locale === "id" ? character.descriptionId : character.descriptionEn;
  const strengths = locale === "id" ? character.strengthsId : character.strengthsEn;
  const shadow = locale === "id" ? character.shadowId : character.shadowEn;
  const element = elementLabels[character.element][locale === "id" ? "id" : "en"];

  useEffect(() => {
    const onScroll = () => setStickyVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shareText = formatShareText(locale, profile.lifeNumber, archetype, tagline);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: copy.shareTitle,
          text: shareText,
          url,
        });
        return;
      } catch {
        /* user cancelled or share failed */
      }
    }
    await handleCopy();
  }

  return (
    <>
      <motion.div
        className={`sticky-header ${stickyVisible ? "sticky-header--visible" : ""}`}
        aria-hidden={!stickyVisible}
      >
        <span>
          {locale === "id" ? "Angka" : "Number"} {profile.lifeNumber} ·{" "}
          {locale === "id" ? character.type : character.type}
        </span>
      </motion.div>

      <motion.section
        className="result"
        style={{ "--character-accent": character.accent } as CSSProperties}
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        aria-live="polite"
      >
        <div className="result__grid">
          <div className="result__hero-col">
            <motion.span
              className="result__number display-xl"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {profile.lifeNumber}
            </motion.span>
            <p className="label-caps result__life-label">{copy.lifeNumber}</p>
            <h1 className="result__archetype">{archetype}</h1>
            <p className="result__tagline">{tagline}</p>
            <CharacterSymbol number={profile.lifeNumber} accent={character.accent} />
          </div>

          <div className="result__detail-col">
            <p className="result__description">{description}</p>

            <dl className="result__meta">
              <div>
                <dt className="label-caps">{copy.typeLabel}</dt>
                <dd>{character.type}</dd>
              </div>
              <div>
                <dt className="label-caps">{copy.elementLabel}</dt>
                <dd>{element}</dd>
              </div>
              <div>
                <dt className="label-caps">{copy.influenceNumber}</dt>
                <dd>{profile.influenceNumber}</dd>
              </div>
              <div>
                <dt className="label-caps">{copy.symbolLabel}</dt>
                <dd className="result__symbol-desc">
                  {locale === "id"
                    ? character.symbolDescriptionId
                    : character.symbolDescriptionEn}
                </dd>
              </div>
            </dl>

            <div className="result__swatch" aria-hidden="true">
              <span style={{ backgroundColor: character.accent }} />
            </div>
          </div>
        </div>

        <div className="result__sections">
          <article className="result__section">
            <h2 className="label-caps">{copy.strengths}</h2>
            <ul>
              {strengths.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="result__section">
            <h2 className="label-caps">{copy.shadow}</h2>
            <ul>
              {shadow.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="result__section result__section--wide">
            <h2 className="label-caps">{copy.relationship}</h2>
            <p>
              {locale === "id" ? character.relationshipId : character.relationshipEn}
            </p>
          </article>

          <article className="result__section result__section--wide">
            <h2 className="label-caps">{copy.career}</h2>
            <p>{locale === "id" ? character.careerId : character.careerEn}</p>
          </article>

          <article className="result__section result__section--growth">
            <h2 className="label-caps">{copy.growth}</h2>
            <p>{locale === "id" ? character.growthId : character.growthEn}</p>
          </article>
        </div>

        <BreakdownTimeline
          dayNumber={profile.dayNumber}
          monthNumber={profile.monthNumber}
          yearNumber={profile.yearNumber}
          locale={locale}
        />

        <div className="result__actions">
          <button type="button" className="btn btn--ghost" onClick={handleCopy}>
            {copied ? copy.copied : copy.copyResult}
          </button>
          <button type="button" className="btn btn--primary" onClick={handleShare}>
            {copy.share}
          </button>
          <button type="button" className="btn btn--text" onClick={onReset}>
            {copy.readAnother}
          </button>
        </div>
      </motion.section>
    </>
  );
}
