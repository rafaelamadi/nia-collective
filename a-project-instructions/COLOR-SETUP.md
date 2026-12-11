---
name: color-setup
description: Per-project setup for shared/styles/colors.css — the PRIMITIVE color layer. Add the project's flat brand palette, keep the neutral grey + status scales. The intent mapping happens later, in SEMANTICS-SETUP.md (done after dimensions).
---

# Color Setup — Primitives (`colors.css`)

This is the **first** design-system step. It covers only `shared/styles/colors.css` — the raw color values. The mapping of these values to intents ("this color is used for X") happens later in **`SEMANTICS-SETUP.md`**, after typography and dimensions.

**Golden rule: a primitive does nothing on its own.** A raw color only affects the UI once a semantic token points at it. So here you just lay down the values; the wiring comes in the semantics step.

## Project record — NIA Collective (filled 7 Dec 2026)

**Source of truth:** `docs/NIA_Collective_Design_System.md` v1.0 (6 Dec 2026), colour sections 2.1–2.9 only.
**Theme:** Light — off-white page (`#fdf9f1`), black text (`#141414`).

| Brand | Role | Signature colour | Token | Text colour on light |
|---|---|---|---|---|
| **NIA Collective** (parent) | Institutional, clear, confident | Black / white / greys | `--color-brand-ink` `#141414`, `--color-brand-paper` `#fdf9f1`, `--color-grey-*` | `--color-brand-ink` |
| **NIA Voice** | Founder-led speaking, moderation, facilitation | Mustard | `--color-mustard-400` `#f6c546` | `--color-mustard-700` `#856c2d` |
| **NIA Impact** | Advocacy-led institutional practice | Brown `#b8977e` | `--color-brown-300` `#b8977e` | `--color-brown-500` `#7f5a3d` |

**Change recorded 7 Dec (supersedes v1.0 role table):** Collective → black/white/greys; Voice → mustard (was coral); Impact → `#b8977e` (was purple `#797cf7`).

**Flags for confirmation:**
- `#b8977e` is **brown 300** in the supplied scale; the scale's **400 base** is `#9a6b47` (white text). Confirm whether Impact's accent is brown 300 (as specified) or the 400 base.
- **Coral** (`--color-coral-*`) and **purple** (`--color-purple-*`) scales are kept but unwired — superseded, pending NIA sign-off.
- **CTA colours:** NOT yet decided — must be asked in `SEMANTICS-SETUP` (brand ≠ action).
- **Feedback error:** brand error `#b3261e` added as `--color-error`; the template's success/warning/error/info scales are kept untouched.

**Kept unchanged (per rules):** neutral 25–950 scale, status scales, and the template placeholder ramps (`primary-*`, `secondary-*`, `sun/navy/ocean`) — the last group is now orphaned and flagged for optional cleanup, not deletion.

## Collect once at project start (used now + in semantics)
- **The palette** — each brand color and what it's used for (its role).
- **Theme** — light or dark (used in the semantics step, but good to know now).
- **Button/CTA colors** — captured separately from brand (they're decoupled; see SEMANTICS-SETUP).

Record the palette at the top of this file per project so it's the source of truth.

## Add the flat brand palette (don't invent shade ramps)
Most Figma handoffs are a flat palette (a few brand colors, no 25–950 ramps). Add them as one clearly-labeled block — never fabricate ramps you weren't given:
```css
/* ===== Project Brand Palette ===== */
--color-brand-primary:   #......;
--color-brand-secondary: #......;
--color-brand-tertiary:  #......;
--color-brand-ink:       #......;  /* darkest neutral — base text on light */
--color-brand-paper:     #......;  /* lightest neutral — page background */
```

## Keep these existing scales (they still matter)
- **Neutral grey scale** — a flat 2-neutral palette (ink + paper) doesn't contain the mid-greys a UI needs for borders, muted text, and disabled states. The neutral scale fills that genuine gap. Keep it.
- **Status scales** (success / warning / error / info) — these are *system* colors (green = success, red = error), not brand. Keep them; they are NOT remapped to brand colors.

## The template's placeholder brand scales
The template ships placeholder brand ramps (e.g. an indigo `--color-primary-*`, a teal `--color-secondary-*`, and a sun/navy/ocean set). After the semantics step repoints intents to your brand block, these become **orphaned** (referenced by nothing). Per the "never delete a token" rule, leave them in the file but flag them for optional cleanup — do not delete unprompted.

## Next step
Once colors are in (and after typography + dimensions), do **`SEMANTICS-SETUP.md`** to repoint the intent tokens at this brand block.
