---
name: typography-setup
description: Per-project method for adapting typography (typography.css + the font loading in app/layout.tsx) to a project's Figma type styles. Covers font families, the type scale, letter-spacing gaps, per-element assignment, and the ask-before-loading-fonts rule.
---

# Typography Setup (per project)

Typography spans **two files** — unlike colors, you cannot do it in one:
- **`shared/styles/typography.css`** — font-family tokens, the size/weight/line-height scale, base element rules, utility classes.
- **`app/layout.tsx`** — where the actual fonts are LOADED and exposed as CSS variables.

Three parts to rework: **font families**, **the type scale** (your Figma values), and **assignment** (which font drives which element).

## Project record — NIA Collective (filled 7 Dec 2026)

**Source:** typography sheet "NIA Collective / Foundations — Typography and type scale" (7 Dec 2026).
**Fonts:** Kanit 400–700 for everything (headings, display, wordmark, body, UI, labels). Oswald was removed on 10 Dec 2026.
**Loading:** `next/font/google`, self-hosted in `app/layout.tsx` (doc §6.2), exposed as `--font-sans-face`; `--font-display` is an alias of `--font-sans`.

| Style | Size | Line | Weight | Family |
|---|---|---|---|---|
| Display / Founders | 200 | 208 | 700 | Kanit |
| Display / Principle | 160 | 164 | 700 | Kanit |
| H1 marketing | 60 | 68 | 600 | Kanit |
| H1 form | 56 | 67 | 600 | Kanit |
| H2 section | 48 | 56 | 600 | Kanit |
| H3 subsection | 40 | 48 | 600 | Kanit |
| H4 card | 32 | 40 | 600 | Kanit |
| H5 form | 24 | 30 | 600 | Kanit |
| H6 compact | 22 | 28 | 600 | Kanit |
| Body / Lead | 24 | 36 | 400 | Kanit |
| Body / Large | 20 | 30 | 400 | Kanit |
| Body / Default | 16 | 24 | 400 | Kanit |
| Body / Small | 15 | 22 | 400 | Kanit |
| Caption / Legal | 14 | 22 | 400 | Kanit |
| UI / Label | 16 | 24 | 500 | Kanit |
| UI / Action | 16 | 24 | 600 | Kanit |
| Label / Eyebrow | 13 | 18 | 600 · uppercase | Kanit |
| Label / Compact | 12 | 18 | 600 · uppercase | Kanit |
| Brand / Wordmark | 22 | 28 | 600 | Kanit |
| Brand / Tagline | 20 | 28 | 600 | Kanit |

**Scaling decisions (7 Dec):**
- **Line heights collapsed to four groups** instead of one token per style — display `1.04`, headings `1.2`, body/UI `1.5`, captions `1.6` (unitless). This keeps H4 at ~38 instead of 40 and H1 at ~72 instead of 68; acceptable rounding, easy to split again if the designer objects.
- **Tracking removed** at the client's request. The sheet specifies +1.2px (eyebrow) and +1px (compact); the two label classes therefore use uppercase only. Re-add as tokens if confirmed.
- **No new class layer was added.** Typography uses the existing size utilities (`.text-xs` … `.text-6xl`) plus the `h1–h6` / `p` element rules. The sheet's 13 / 15 / 22 and 160 / 200 sizes have no class yet — add steps only when a page actually needs them.

**Scale:** core 12·13·14·15·16·20·22·24·32·40·48·56·60; editorial 160·200. No size token was deleted — the existing `--text-*` ramp was updated to these values and `6xl–8xl` added.

**Open — mobile:** the sheet supplies desktop only. The large steps currently use `clamp()` with provisional minimums so the site stays responsive; replace with the designer's mobile values when supplied. Body stays ≥16px per doc §4.2.

## 1. Font families — loading lives in `layout.tsx`, and you MUST ask how
The correct chain is: **`layout.tsx` loads a font → exposes a CSS variable → `typography.css` points `--font-*` at that variable → components use the `--font-*` token only** (never the raw font name).
```
layout.tsx:   const display = localFont({ ..., variable: '--font-display-face' })
typography:   --font-display: var(--font-display-face);
component:    className="font-display"
```
- **Ask before wiring the loading.** Each font loads either locally (`next/font/local`), from Google, or another server — that's the user's call, not a default. Never silently self-host and never silently add a remote `<link>`.
- **Align the two files.** Templates often have a disconnect (e.g. `typography.css` names one font while `layout.tsx` loads another). Reworking families means making `--font-*` reference exactly what `layout.tsx` actually loads, and stripping any leftover placeholder/remote font tags the project isn't using.

## 2. The type scale — your Figma values (update + add, never delete)
The `--text-*`, `--weight-*`, `--leading-*` tokens are per-project Figma type styles.
- **Update** existing token values to your Figma scale.
- **Expect to ADD larger steps.** The base template scale typically stops around `--text-5xl` (48px); real hero/display headings need more (projects have added `4xl-5`, `6xl`, `7xl`, `8xl`, `8xl-5`, `9xl` up to ~200px). Add what your scale defines.
- **Never delete** an existing size token — only update or add.

## 3. Letter-spacing is a genuine gap — add it (flag first)
Figma type styles include letter-spacing, but the base template usually has **no letter-spacing tokens at all**. Reworking typography means *adding* a `--tracking-*` group (e.g. `--tracking-tight`, `--tracking-normal`, `--tracking-wide`) plus matching utility classes. Adding a new token group needs a heads-up per the "ask before inventing tokens" rule — but it's expected here, not optional, since the design system requires it.

## 4. Assignment — which font is used for which thing (the "semantic" layer)
Parallel to "this color is for this specific thing." Decide and wire, in the base element rules + utility classes:
- Headings (`h1`–`h6`) → usually `--font-display`.
- Body / `p` → usually `--font-sans`.
- Any font reserved for one specific use (a display face used only for heroes) → its own utility class, applied deliberately.
Wire these through the `--font-*`/`--text-*` tokens — never raw font names or px in JSX.

## 5. Display-font kerning (only if the user flags it — not a default)
Most fonts are fine. If the user reports a specific display font crowding/overlapping at large sizes, the known starting fix (apply to the affected large headings):
```
[font-kerning:none] [font-variant-ligatures:none] [font-feature-settings:'liga'_0,'kern'_0]
```
```css
font-kerning: none; font-variant-ligatures: none; font-feature-settings: 'liga' 0, 'kern' 0;
```
Do NOT apply automatically — only when a font actually exhibits the issue.

## What to collect from the user before reworking
1. **Fonts + how each loads** (display = X self-hosted; body = Y Google; etc.).
2. **The Figma type scale** — sizes, weights, line-heights, letter-spacing.
3. **Assignment** — which font for headings, body, and any single-purpose font.

## Verification
Confirm `--font-*` tokens resolve to actual loaded fonts (not a fallback), no remote font `<link>` remains unless the user chose remote loading, and the `/design-system` typography section renders the updated scale.
