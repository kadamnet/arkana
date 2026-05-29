# ARKANA · Nine Archetypes

Single-page experience that reads your character from birth date alone — no quiz, no login. Built with editorial dark aesthetics, cinematic number animation, and nine fully written archetype profiles (ID + EN).

## Stack

- **Next.js 16** (App Router)
- **TypeScript** (strict)
- **Tailwind CSS v4** with custom design tokens
- **Framer Motion** for animation
- Client-side numerology — no backend required

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Development server       |
| `npm run build`| Production build         |
| `npm run start`| Production server        |
| `npm run test` | Run numerology unit tests|
| `npm run lint` | ESLint                   |

## Numerology Algorithm

1. Concatenate birth date digits: `29-10-1995` → `29101995`
2. Sum all digits: `36`
3. Reduce until single digit `1–9`: `36` → `9`
4. **Influence Number** = sum before final reduction (`36`)
5. **Day / Month / Year Numbers** = separate reduction of DD, MM, YYYY

QA example: `29-10-1995` → Life Character **9** (Insting / The Instinct Guardian).

## Design Tokens

Defined in `src/app/globals.css`:

| Token            | Dark      | Purpose              |
|------------------|-----------|----------------------|
| `--bg-primary`   | `#0c0c0d` | Page background      |
| `--bg-elevated`  | `#161618` | Cards, toggles       |
| `--text-primary` | `#f0ebe3` | Body text            |
| `--text-muted`   | `#8a8580` | Labels, secondary    |
| `--accent-1…9`   | per char  | Character accents    |

Typography: **Instrument Serif** (display) + **DM Sans** (body).

## Project Structure

```
src/
  app/           # Layout, globals, page
  components/    # DateInput, CalculationStage, ResultReveal, …
  context/       # Theme + locale provider
  data/          # characters.ts, i18n.ts
  hooks/         # useCharacterCalculation
  lib/           # numerology.ts + tests
```

## Features

### MVP
- Hero + DD/MM/YYYY input with auto-advance
- Cinematic calculation animation
- Full result with strengths, shadow, relasi, karier, growth
- Day / Month / Year breakdown (accordion)
- Influence Number
- Copy & Share (Web Share API + clipboard fallback)
- ID / EN toggle
- Dark (default) / Light theme toggle
- Responsive 320px–1440px+

### Phase 2 (stubbed)
- Compatibility checker
- Daily insight
- Export result card as 9:16 image

## Deploy (Vercel)

```bash
npm run build
```

Connect the repo to Vercel — no environment variables required.

## Disclaimer

For reflection and entertainment. Not a substitute for professional psychological assessment.
