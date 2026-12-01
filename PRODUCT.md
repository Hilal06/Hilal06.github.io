# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Tech recruiters, engineering hiring managers, and prospective clients evaluating a Backend, Full-Stack, and Embedded IoT Engineer.

## Product Purpose
Provide a fast, readable, and technically credible personal portfolio showcasing backend microservices, hardware-integrated IoT projects, verified internship experience (PT. PAL INDONESIA and CV. Alva Indo Pratama), live GitHub repository metadata, and direct contact capability.

## Positioning
High-craft developer portfolio built with Svelte 5 Runes, Tailwind CSS v4, GSAP reduced-motion-aware motion, and a crisp Warm Stone & Terracotta architectural light-mode aesthetic.

## Operating Context
Evaluated on desktop and mobile web browsers by tech recruiters during candidate screening, hiring managers reviewing project architecture and code quality, and clients testing live project previews or downloading the resume PDF.

## Capabilities and Constraints
- Svelte 5 with native Runes (`$state`, `$derived`, `$effect`, `$props`) and callback props
- Tailwind CSS v4 `@theme` design tokens in `src/app.css`
- GSAP `gsap.matchMedia()` motion with explicit `prefers-reduced-motion` support and cleanup
- Live GitHub REST API hydration (`src/lib/github.ts`) backed by 1-hour `localStorage` caching and local fallbacks
- Web3Forms integration with persistent error recovery and direct `mailto:` fallback
- Bilingual EN / ID support (`src/lib/i18n.ts`) and accessible keyboard-navigable project/resume modals

## Brand Commitments
- Committed Light Mode identity: warm drafting-stone canvas (`#e8e5de`), crisp white cards (`#ffffff`), and WCAG AA terracotta accents (`#c43f1e` / `#a33218`)
- Sharp 0px architectural geometry with 1px hairline borders
- Authentic engineering proof first, zero artificial loading blockers or decorative theater

## Evidence on Hand
- Curated project showcase with explicit categories and screenshots in `src/data/projects.json`
- Verified academic and internship credentials grounded in `public/resume.pdf`
- Live GitHub API integration with bundled `public/avatar.jpg` fallback

## Product Principles
1. Immediate Proof First: Show work, credentials, and live repositories right away without blocking preload curtains.
2. Contrast & Legibility: Maintain >=4.5:1 WCAG AA text contrast across all warm-stone and white surfaces.
3. Lean Implementation: Minimalist, dependency-light client architecture with zero dead code.
4. Accessibility & Motion Discipline: Keyboard-first focus states, semantic heading trees, and full `prefers-reduced-motion` compliance.

## Accessibility & Inclusion
- WCAG AA compliant text and button contrast across light-mode tokens.
- Semantic HTML landmarks (`<header>`, `<main>`, `<footer>`, `<h1>` -> `<h4>`), skip-to-content link, and accessible modal dialogs.
