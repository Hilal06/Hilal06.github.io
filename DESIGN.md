---
name: Hilal06 Portfolio Website
description: Warm stone and terracotta architectural developer portfolio built with Svelte 5 Runes, Tailwind CSS v4, and GSAP.
colors:
  primary: "#c43f1e"
  primary-deep: "#a33218"
  primary-signal: "#d94e28"
  primary-soft: "#fef3ed"
  primary-border: "#fbc4a0"
  canvas-stone: "#e8e5de"
  surface-paper: "#f0eee8"
  surface-raised: "#f5f3ef"
  surface-card: "#ffffff"
  ink-primary: "#161616"
  ink-secondary: "#464542"
  ink-muted: "#57554f"
  border-stone: "#c8c5bc"
  status-ok: "#166534"
  status-err: "#b91c1c"
  status-err-bg: "#fef2f2"
  status-err-border: "#fecaca"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, Inter, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Plus Jakarta Sans, Inter, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3.375rem)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "JetBrains Mono, SF Mono, monospace"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Plus Jakarta Sans, Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, SF Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  none: "0px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface-card}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
  button-secondary:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  card-surface:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "24px"
  chip-primary:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary-deep}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
---

# Design System: Hilal06 Portfolio Website

## Overview

**Creative North Star: "Stratum Drafting Atelier"**

A daylight-first, architectural developer portfolio modeled on engineering drafting paper, warm mineral stone, and crisp 1px structural boundaries. Every visual decision favors instant scannability, tactile light-mode contrast, and unembellished technical proof.

**Key Characteristics:**
- **Committed Light Mode:** Warm drafting-stone canvas (`#e8e5de`), paper surfaces (`#f0eee8`), and crisp white elevated cards (`#ffffff`).
- **Sharp Zero-Radius Geometry:** All surfaces, buttons, badges, and modal containers use `0px` corners with `1px` borders.
- **Terracotta Restraint:** Terracotta (`#c43f1e` / `#a33218`) marks primary calls to action and key labels while preserving WCAG AA contrast.

## Colors

The palette pairs warm mineral neutrals with a single burnt-terracotta accent family and high-contrast semantic statuses.

### Primary
- **Terracotta Action** (`#c43f1e`): Primary CTA button fills paired with white text (`5.17:1` contrast).
- **Deep Terracotta Ink** (`#a33218`): Hover button fills and small accent text on stone or white surfaces (`5.52:1`–`6.94:1` contrast).
- **Signal Terracotta** (`#d94e28`): Reserved strictly for 1px accent borders and small indicator squares (never small body text).
- **Terracotta Tint** (`#fef3ed`): Background fill for primary skill chips paired with `#fbc4a0` border and Deep Terracotta Ink text.

### Neutral
- **Drafting Stone** (`#e8e5de`): Root page canvas overlaid with a faint `40px` engineering grid.
- **Warm Paper** (`#f0eee8`): Secondary surface wells, schematic fallbacks, and form inputs.
- **Raised Paper** (`#f5f3ef`): Subtle hover surface state.
- **Card White** (`#ffffff`): Primary content cards, floating navbar, and modal dialogs.
- **Charcoal Ink** (`#161616`): Display headings and primary labels.
- **Graphite Ink** (`#464542`): Body paragraphs and card descriptions (`7.7:1`+ on stone).
- **Slate Stone** (`#57554f`): Muted metadata and timestamps (`5.9:1`+ on stone).
- **Hairline Stone** (`#c8c5bc`): Structural `1px` borders and row dividers.

### Named Rules
**The One Voice Rule.** Accent terracotta is reserved for primary actions and active section markers, occupying well under 10% of any viewport.
**The WCAG AA Floor Rule.** Every text token must hold at least `4.5:1` contrast against every surface it sits on, and UI labels remain `>= 12px` (`0.75rem`).

## Typography

**Display Font:** Plus Jakarta Sans (with Inter, system-ui, sans-serif fallback)
**Body Font:** Plus Jakarta Sans (with Inter, system-ui, sans-serif fallback)
**Label/Mono Font:** JetBrains Mono (with SF Mono, monospace fallback)

**Character:** Geometric sans-serif clarity for readable prose paired with crisp monospace for technical tags, navigation, and code blocks.

### Hierarchy
- **Display** (`800`, `clamp(2.25rem, 5vw, 3.75rem)`, `1.08` line-height, `-0.025em` tracking): Hero headline only.
- **Headline** (`900`, `clamp(2rem, 4.5vw, 3.375rem)`, `1.05` line-height, `-0.03em` tracking): Section `<h2>` headings (`Selected Work`, `Background & Technical Stack`, `Contact`).
- **Title** (`800`, `1.5rem`, `1.25` line-height): Project card titles and subsection headers (`<h3>`).
- **Body** (`400`, `1rem`, `1.6` line-height): Bio, project descriptions, and overview prose (`<= 65ch`).
- **Label** (`600`, `0.75rem`, `1.4` line-height): Navigation links, filter buttons, tech chips, and status metadata (`>= 12px` minimum).

## Layout

Fluid 12-column grid layout inside a `max-w-7xl` container with `px-6 sm:px-12 lg:px-24` horizontal padding and `py-24 sm:py-32` section rhythm. Navigation links follow exact top-to-bottom DOM order (`Projects` -> `About` -> `Skills` -> `Contact`).

## Elevation & Depth

Surfaces rely on `1px` `#c8c5bc` borders and tonal stepping (`#e8e5de` -> `#f0eee8` -> `#ffffff`) rather than heavy drop shadows. Subtle shadows (`shadow-sm` / `shadow-xl`) appear only on the fixed floating navigation bar and modal dialogs.

## Shapes

Strictly `0px` sharp corners across all containers, buttons, inputs, and scrollbars. No pill capsules or rounded cards.

## Components

### Buttons
- **Shape:** Sharp rectangular (`0px` radius), minimum `44px` touch target height.
- **Primary:** Solid `#c43f1e` (`#a33218` hover) with `#ffffff` mono uppercase label and `12px 24px` padding.
- **Secondary:** `#ffffff` card surface (`#f0eee8` hover) with `1px solid #c8c5bc` border and `#161616` text.

### Chips
- **Style:** `4px 10px` padding, `12px` JetBrains Mono, `1px` border (`#fbc4a0` + `#fef3ed` fill for primary stack; `#c8c5bc` + `#f0eee8` fill for supporting tools).

### Cards / Containers
- **Corner Style:** `0px` sharp corners.
- **Background:** `#ffffff` surface over `#e8e5de` grid canvas.
- **Border:** `1px solid #c8c5bc` (transitions to `#161616` on interactive card hover).

### Inputs / Fields
- **Style:** `#f0eee8` fill, `1px solid #c8c5bc`, `0px` radius, `16px` mobile / `14px` desktop text size.
- **Focus:** Border shifts to `#c43f1e` on `#ffffff` background with visible `2px` focus ring.

### Navigation
- **Style:** Sticky top bar (`#ffffff/95` with `backdrop-blur-md` and `1px solid #c8c5bc`), `transform: scaleX()` active/hover underline indicator, `IntersectionObserver` scroll-spy state, and responsive `44px` mobile drawer links.

## Do's and Don'ts

### Do:
- **Do** use `@theme` CSS custom properties (`var(--color-*)`) for every surface, border, and text color.
- **Do** keep all functional UI text at `12px` (`text-xs`) or larger and `>= 4.5:1` contrast.
- **Do** honor `prefers-reduced-motion` across CSS transitions, GSAP `matchMedia()`, and Svelte transitions.
- **Do** draw icons as crisp inline SVGs rather than raw Unicode glyphs or emoji.

### Don't:
- **Don't** mix dark `#121110` blocks, gradient text, or `rounded-full` / `rounded-xl` corners into the light drafting system.
- **Don't** place decorative micro-eyebrows above section headings or skip `<h2>` levels.
- **Don't** transition layout properties like `width` or `height` (animate `transform` and `opacity` only).
- **Don't** leave `LoadingScreen` curtains or blocking delays before above-the-fold Hero content.
