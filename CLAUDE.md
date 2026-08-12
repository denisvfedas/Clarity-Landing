# CLAUDE.md — Clarity Landing Page

This file governs all implementation work on the Clarity marketing landing page. Read it before writing or editing any `index.html`, `css/styles.css`, or `js/main.js` code in this repo.

## 1. Project Overview

**Clarity** is a SaaS product that replaces spreadsheets for mid-sized businesses — same familiar grid workflow, but with real-time collaboration, automation, and data integrity that spreadsheets can't offer. This repo contains a single-page marketing landing page whose job is to convert visitors (ops leads, finance managers, team leads at 50–500 person companies) into trial signups.

**Tone:** professional, confident, data-savvy. Not playful, not enterprise-stiff. Copy should speak to the pain of spreadsheet chaos (broken formulas, version conflicts, "final_v3.xlsx") and position Clarity as the calm, structured upgrade.

## 2. File Structure

Strict separation of concerns. No exceptions.

```
/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── assets/
    └── ...(images, icons, favicons)
```

- `index.html` — markup only. No `<style>` blocks, no `style="..."` attributes, no inline `<script>` blocks or `onclick="..."` handlers.
- `css/styles.css` — one stylesheet, organized top-to-bottom by section in the same order as the page (see §4). All values pulled from tokens defined in `:root` (see §3).
- `js/main.js` — one script file, vanilla JS only. Loaded with `defer` in `index.html`'s `<head>`.
- No other CSS or JS files are to be added unless a section's complexity genuinely requires splitting — ask before doing so.

## 3. Design System — Dark Mode Only

This site has **exactly one visual mode: dark**. Do not implement a light theme, a theme toggle, or a `prefers-color-scheme: light` branch. Every color decision assumes a dark canvas.

### Color tokens (define in `:root`)

| Token | Purpose | Example value |
|---|---|---|
| `--bg-base` | Page background | `#0B0D12` |
| `--bg-surface` | Card / section background | `#12151C` |
| `--bg-elevated` | Modals, dropdowns, elevated panels | `#1A1E27` |
| `--text-primary` | Headlines, primary body text | `#F5F6F8` |
| `--text-secondary` | Supporting copy | `#A6ACBB` |
| `--text-muted` | Captions, footnotes | `#6B7280` |
| `--accent` | Primary brand accent (Electric Indigo/Violet) | `#6366F1` |
| `--accent-hover` | Accent hover state | `#7C7FF5` |
| `--accent-active` | Accent pressed state | `#4F52D6` |
| `--border-subtle` | Card/divider borders | `#242835` |
| `--success` | Positive semantic color | `#34D399` |
| `--error` | Negative semantic color | `#F87171` |

All text/background pairings must meet **WCAG AA contrast (4.5:1 for body text, 3:1 for large text/UI elements)**. Verify accent-on-dark and text-on-surface combinations before use.

### Typography

- Font stack: system-first (`-apple-system, "Segoe UI", Inter, Roboto, sans-serif` or self-hosted `Inter` if a webfont is added — no CDN font loading).
- Define a type scale as tokens: `--fs-xs` through `--fs-4xl` (or similar), plus `--fw-regular` (400), `--fw-medium` (500), `--fw-bold` (700).
- One `<h1>` per page (in the Hero). Section headings are `<h2>`.

### Spacing

- 8px base grid. Define `--space-1` (4px) through `--space-12` (96px) as tokens. No arbitrary pixel values in component rules — always reference a spacing token.

### Radius & Elevation

- Define `--radius-sm/md/lg` and shadow tokens (`--shadow-card`, `--shadow-glow`) tuned for dark UI — soft, low-opacity black shadows plus an optional subtle accent glow on primary CTAs.

## 4. Page Sections (in order)

Build in this exact order, top to bottom:

1. **Nav** — logo (wordmark "Clarity"), link group (Features, How it Works, Pricing, Testimonials), a single primary CTA button ("Start Free Trial"). Sticky on scroll, background transitions from transparent to `--bg-surface` after scroll threshold (JS-driven).
2. **Hero** — `<h1>` headline, one-sentence subheadline, primary CTA + secondary ("Watch Demo" / ghost-style) CTA, hero visual (product screenshot placeholder or illustration).
3. **Social Proof** — "Trusted by teams at" label + a logo strip of customer companies (grayscale/muted logos, static — no carousel required).
4. **Features (4)** — grid of 4 cards, each with icon, title, 1–2 sentence description. Equal visual weight, 2x2 on desktop, stacked on mobile.
5. **How It Works (3 steps)** — numbered sequence (01/02/03), each step with title + short description, laid out horizontally on desktop / stacked on mobile.
6. **Testimonials (3)** — quote, name, role + company, avatar (placeholder circle if no image). 3-column on desktop, stacked on mobile.
7. **Pricing (3 tiers)** — **Starter**, **Pro**, **Enterprise**. Each card: tier name, price, one-line description, feature checklist, CTA button. The **Pro** tier is visually emphasized (border in `--accent`, "Most Popular" badge, slightly elevated) as the recommended plan.
8. **Final CTA** — full-width closing banner reiterating the value prop with one prominent CTA button. Visually distinct background (`--bg-elevated` or accent-tinted) to mark the page's last conversion point.
9. **Footer** — nav link columns (Product, Company, Legal), social icons, copyright line. Muted text colors (`--text-muted`), small type scale.

## 5. Technical Rules

### HTML
- Semantic elements throughout: `<header>`, `<nav>`, `<main>`, `<section>` per page section, `<article>` for repeated cards (features/testimonials/pricing), `<footer>`.
- Exactly one `<h1>` on the page; heading levels must not skip (h2 → h3, never h2 → h4).
- Every `<img>` requires a meaningful `alt` (or `alt=""` if purely decorative).
- Interactive elements use real `<button>`/`<a>` tags — never a `<div>` with a click handler.

### CSS
- **BEM naming**: `.block__element--modifier` (e.g. `.pricing-card__title--highlighted`). No ID selectors for styling, no deeply nested selectors (max 2–3 levels).
- **Mobile-first**: base styles target mobile; use `min-width` media queries to scale up. Breakpoints: `480px`, `768px`, `1024px`, `1280px` — define as CSS custom properties or documented constants.
- No `!important`. No inline styles. No hardcoded hex colors, px spacing, or font sizes inside component rules — always reference a token from §3.
- Use Flexbox/Grid for layout; avoid float-based layout entirely.

### JavaScript
- Vanilla ES6+, zero dependencies, zero build step (no bundler, no transpiler — code must run as-is in evergreen browsers).
- `<script src="js/main.js" defer>` in `<head>`.
- **Progressive enhancement**: the page must remain fully readable and navigable (including anchor-link nav) if JS fails to load. JS only enhances (sticky nav shadow, mobile menu toggle, smooth scroll, testimonial/pricing interactions) — it must not be required for core content access.
- Scope all DOM queries defensively (`querySelector` + null checks) since this is a single-page script with no framework guardrails.

### Accessibility
- All interactive elements keyboard-navigable with a visible focus state using `--accent` (e.g. `outline: 2px solid var(--accent)`).
- Sufficient contrast per §3 color rules.
- `aria-label`/`aria-expanded` on the mobile nav toggle; landmark roles implicit via semantic HTML.

### Performance
- No external font or icon CDNs unless explicitly justified — prefer system fonts and inline SVG icons.
- Images: appropriate sizing/compression, `loading="lazy"` on below-the-fold images (social proof logos, testimonial avatars).
- No unused CSS/JS shipped — every rule and function should map to something rendered on this page.

### Naming Conventions
- Files: lowercase, hyphen-separated (`main.js`, `styles.css`).
- CSS classes: BEM as above, section-prefixed where helpful (`.hero__title`, `.pricing__tier--enterprise`).
- IDs reserved for anchor-link targets only (`#pricing`, `#features`), never used for styling.

## 6. Explicitly Out of Scope

Do not introduce any of the following without an explicit request:
- A light mode, theme toggle, or `prefers-color-scheme` branching
- CSS or JS frameworks/libraries (Tailwind, Bootstrap, React, jQuery, etc.)
- A build pipeline (webpack, Vite, Sass compilation, etc.)
- Inline styles or inline scripts in `index.html`
- Additional pages beyond this single landing page
- Mixing HTML/CSS/JS concerns across files
