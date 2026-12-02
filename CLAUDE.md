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

| Token | Purpose | Value |
|---|---|---|
| `--bg-base` | Page background | `#0B0D12` |
| `--bg-surface` | Card / section background | `#12151C` |
| `--bg-elevated` | Modals, dropdowns, elevated panels | `#1A1E27` |
| `--text-primary` | Headlines, primary body text | `#F5F6F8` |
| `--text-secondary` | Supporting copy | `#A6ACBB` |
| `--text-muted` | Captions, footnotes | `#8B93A3` |
| `--accent` | Primary brand accent (Spreadsheet Green) — fills, borders, focus rings, glows | `#15803D` |
| `--accent-hover` | Accent fill hover state | `#166534` |
| `--accent-active` | Accent fill pressed state | `#14532D` |
| `--accent-text` | Accent as a *foreground* on dark backgrounds (decorative numerals, icons, typewriter caret) | `#4ADE80` |
| `--border-subtle` | Card/divider borders | `#242835` |
| `--success` | Positive semantic color | `#34D399` |
| `--error` | Negative semantic color | `#F87171` |

All text/background pairings must meet **WCAG AA contrast (4.5:1 for body text, 3:1 for large text/UI elements)**. Verify accent-on-dark and text-on-surface combinations before use.

**These exact values were tuned, not guessed.** An automated audit (method described under §5 Accessibility) caught 34 failing pairs on the first pass. Two root causes, both fixed at the token level so every usage sitewide inherited the fix:
- `--text-muted` at `#6B7280` failed 4.5:1 against **all three** background tokens (as low as 3.45:1 on `--bg-elevated`). Lightened to `#8B93A3`, which clears 4.5:1 against the darkest-contrast case (`--bg-elevated`) with margin.
- White text (`--text-primary`) on a solid `--accent` fill only hit 4.13:1 with the original indigo accent — this broke every primary button and the pricing "Most Popular" badge. The fix (darken the fill until white text clears 4.5:1) carried over to the switch to green below.

**Why green, and why two greens.** The brand accent moved from indigo/violet to green — green is the color of spreadsheets, so it reads as "this is the grid you know" at a glance. Measured ratios (WCAG, against `--text-primary` `#F5F6F8` and the three backgrounds):

| Token | vs. white text | vs. `--bg-base` | vs. `--bg-surface` | vs. `--bg-elevated` |
|---|---|---|---|---|
| `--accent` `#15803D` | 4.64 ✅ | 3.87 | 3.64 | 3.33 |
| `--accent-hover` `#166534` | 6.59 ✅ | 2.73 | 2.56 | 2.34 |
| `--accent-active` `#14532D` | 8.43 ✅ | 2.13 | 2.00 | 1.83 |
| `--accent-text` `#4ADE80` | 1.61 ❌ | 11.15 ✅ | 10.48 ✅ | 9.57 ✅ |

- A green dark enough to hold white text (≥4.5:1) is, by construction, too dark to read as text on a dark surface; and a green bright enough to read on dark surfaces can't hold white text. So the role is split: **`--accent` (+ hover/active) is for fills** — buttons, badges, the featured-card border, focus outlines (≥3:1 on every background), glows and `color-mix` tints. **`--accent-text` is for green foreground marks** — step numerals, feature icons, the hero caret.
- Hover/active go *darker* than `--accent`, not lighter: any lighter green drops white button text below 4.5:1 (e.g. `#059669` is only 3.48:1).
- Never put white text on `--accent-text`, and never use `--accent`/`--accent-hover`/`--accent-active` as a text color. Where brand color is wanted behind white text (e.g. testimonial avatar initials), tint the *container* via `color-mix(in srgb, var(--accent) 30%, var(--bg-elevated))` (11.4:1 with white).
- `--success` (`#34D399`) is now close in hue to the accent. That's fine for decoration (hero mockup cells/avatars), but don't rely on accent vs. success color alone to carry meaning.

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

1. **Nav** — ✅ *implemented*. Logo (wordmark "Clarity"), link group (Features, How it Works, Pricing, Testimonials), a single primary CTA button ("Start Free Trial", opens the Trial Signup Modal — see item 10). There is deliberately **no "Sign in" button** — the nav has exactly one action, so visitors aren't split between two CTAs. `position: sticky`; background transitions from transparent to `--bg-surface` (with a `--border-subtle` divider) once `window.scrollY` passes a small threshold, via a JS-toggled `nav--scrolled` class. Below the `768px` breakpoint, the link group + CTA collapse into a dropdown panel controlled by an accessible hamburger button.
2. **Hero** — ✅ *implemented*. `<h1>` headline, one-sentence subheadline, primary CTA + secondary ("Watch Demo" / ghost-style) CTA, hero visual (product screenshot placeholder or illustration). The visual is an inline SVG spreadsheet-grid mockup (browser-chrome dots, two highlighted cells, collaborator avatars) rather than an image file — no product screenshot exists yet, and inline SVG avoids an external asset while still reading as "product UI." It's marked `aria-hidden="true"` since it's decorative reinforcement of text already on the page. Layout stacks content above the visual below `1024px`, goes side-by-side at `1024px`+; CTAs stack full-width below `480px`, sit side-by-side above it. **Typewriter effect**: the last phrase of the `<h1>` (`<span data-typewriter>`) cycles through the pipe-separated `data-typewriter-words` (chaos. / broken formulas. / version conflicts. / final_v3.xlsx.) with a blinking `--accent-text` caret (`hero__typewriter--active`). The HTML ships "chaos." so no-JS and `prefers-reduced-motion: reduce` users get the static headline; JS sets a stable `aria-label` on the `<h1>` and `aria-hidden` on the animating span so screen readers don't hear partial words, and reserves the tallest phrase's height via `--typewriter-min-height` (re-measured on resize) to prevent layout shift. **Mockup entrance**: the hero visual is a scroll-reveal target (see the Scroll Reveal rule in §5 CSS); once it reveals, its avatars and two highlighted cells fade in one after another (0.5s → 1.2s delays), as if collaborators were editing live.
3. **Social Proof** — ✅ *implemented*. "Trusted by teams at" label (a real `<h2>`, visually styled small/muted — see the heading-hierarchy note below) + a logo strip of 6 placeholder company wordmarks (`Northwind`, `Fenwick & Co.`, `Loop Analytics`, `Bramble`, `Vertex Mfg.`, `Halcyon` — invented names, not real companies). Rendered as plain styled text rather than image/SVG logos, since there are no real customer marks to display yet; wraps on mobile.
4. **Features (4)** — ✅ *implemented*. Grid of 4 cards (Real-Time Collaboration, Built-In Automation, Data You Can Trust, The Grid You Already Know), each with a hand-authored inline SVG line icon (`currentColor`, tinted via CSS), `<h3>` title, 1–2 sentence description. 1 column on mobile, 2x2 from `768px`.
5. **How It Works (3 steps)** — ✅ *implemented*. An `<ol>` (genuine sequence semantics) of 3 steps (Import your spreadsheets / Invite your team / Automate the busywork), each with a decorative `01`/`02`/`03` numeral, `<h3>` title, description. Section sits on `--bg-surface` to visually separate it from Features — see the alternating-background rhythm note below. Stacked on mobile, horizontal row from `768px`.
6. **Testimonials (3)** — ✅ *implemented*. `<blockquote>` + `<footer>` per card (Maya Chen/Fenwick & Co., Daniel Ortiz/Northwind, Priya Raman/Loop Analytics — invented people and companies, consistent placeholders reused from Social Proof). Avatar is a circle (`border-radius: 50%`, the one legitimate non-token exception — see CSS rules) showing initials in `--text-primary` on an accent-tinted background, not a photo. 1 column on mobile, 3-column from `768px`.
7. **Pricing (3 tiers)** — ✅ *implemented*. **Starter** ($29/mo, ghost CTA), **Pro** ($79/mo, `.pricing__card--featured`: `--accent` border, `--shadow-glow`, "Most Popular" badge, primary CTA, slightly elevated via `translateY` at `768px`+), **Enterprise** (custom pricing, "Contact Sales" ghost CTA — goes to sales, so it does *not* open the trial modal). **Monthly/Annual billing toggle**: a segmented control (`.pricing__billing`, `role="group"` with two `aria-pressed` buttons, `data-billing="monthly|annual"`) between the intro and the grid. Annual is 20% off, shown as a per-month equivalent: Starter $29 → $23/mo ($276 billed annually), Pro $79 → $63/mo ($756 billed annually). Both price sets live in the HTML as `data-price-monthly`/`data-price-annual` on `[data-price]` and `data-note-monthly`/`data-note-annual` on the `.pricing__billing-note` line, so price copy is edited in markup, not JS. The toggle is hidden without JS (`.js .pricing__billing`), and the page then shows monthly prices. Starter/Pro trial CTAs pass `data-trial-plan` so the modal names the chosen plan. Feature checklists use a single `<symbol id="icon-check">` defined once in a hidden sprite near the top of `<body>` and referenced per-item via `<use href="#icon-check">`, rather than repeating the same SVG path 14 times — see the icon-sprite pattern in the CSS rules below.
8. **Final CTA** — ✅ *implemented*. One `<h2>`, one-line subtitle, single primary CTA. Background is a `radial-gradient` blending `color-mix(in srgb, var(--accent) 14%, var(--bg-elevated))` into `--bg-elevated`, giving the accent-tinted-glow look the spec called for without a hardcoded gradient color.
9. **Footer** — ✅ *implemented*. Brand block (wordmark + tagline) + 3 link columns (Product/Company/Legal, `<h3>` headings, Product links reuse the same anchors as Nav) + bottom bar (copyright, 3 social icons: X, LinkedIn, GitHub — simplified generic line-art glyphs, not exact trademarked logos). Columns stack on mobile, row out from `768px`.
10. **Trial Signup Modal** — ✅ *implemented*. This is an overlay, not a page section: a native `<dialog class="modal" data-trial-modal>` placed after the footer. Every "Start Free Trial" CTA (Nav, Hero, Starter, Pro, Final CTA) is a `<button data-trial-open>` that calls `showModal()`. Using `<dialog>` gets focus trapping, Esc-to-close, the `::backdrop` and top-layer stacking from the browser, with no custom focus-trap code. It contains a form with **Full name** + **Work email** (`required`, `autocomplete`, `autofocus` on name, `novalidate` so JS shows styled inline errors instead of browser bubbles). Errors use `aria-invalid` + `aria-describedby` → `.modal__error` text in `--error`. The first invalid field gets focus, and an error clears as soon as the user types in that field. A valid submit swaps to a success view ("You're in, {first name}!") and moves focus to its heading. Closing (✕, Esc, backdrop click, or the success view's Close) resets the form for the next open. Opening from inside the mobile nav also closes that dropdown. `body:has(.modal[open])` locks page scroll. **There is no backend yet**: the submit handler has a marked spot where the signup request would go; nothing is sent anywhere.

## 5. Technical Rules

### HTML
- Semantic elements throughout: `<header>`, `<nav>`, `<main>`, `<section>` per page section, `<article>` for repeated cards (features/testimonials/pricing), `<footer>`.
- Exactly one `<h1>` on the page; heading levels must not skip (h2 → h3, never h2 → h4). Every named page section (§4) gets a real `<h2>` even if it's styled small/muted (e.g. Social Proof's "Trusted by teams at") — semantics and visual size are independent, so a heading can be tiny and a non-heading can be huge. Card/step titles inside a section (feature cards, pricing tiers, footer columns) are `<h3>`. The Footer's `<h3>` column headings have no dedicated `<h2>` of their own — that's fine, they're not skipping a level, just continuing the sequence from whatever `<h2>` last appeared in `<main>`.
- Every `<img>` requires a meaningful `alt` (or `alt=""` if purely decorative).
- Interactive elements use real `<button>`/`<a>` tags — never a `<div>` with a click handler. Pick by what the element *does*: navigating to a URL/anchor → `<a href>`; triggering behavior on this page (opening the trial modal, switching billing period) → `<button type="button">`. That's why the trial CTAs are buttons, not `<a href="#">`.
- Modal/dialog headings are `<h2>`: the dialog is its own context outside `<main>`, so its title starts at the section level.

### CSS
- **BEM naming**: `.block__element--modifier` (e.g. `.pricing-card__title--highlighted`). No ID selectors for styling, no deeply nested selectors (max 2–3 levels).
- **Mobile-first**: base styles target mobile; use `min-width` media queries to scale up. Breakpoints: `480px`, `768px`, `1024px`, `1280px`. CSS custom properties cannot be referenced inside `@media` feature values, so these are documented constants (see the comment block above the Base/Reset section in `styles.css`) referenced directly in media queries, not `:root` tokens.
- **JS-dependent visual states**: when a CSS rule only applies once JS has enhanced the page (e.g. a collapsible mobile menu), scope it under a `.js` ancestor selector rather than hiding it unconditionally — `main.js` adds `.js` to `<html>` on load. This is what keeps the no-JS page fully navigable per the Progressive Enhancement rule below. Watch specificity: a rule like `.js .nav__toggle { display: inline-flex; }` will beat a plain `.nav__toggle { display: none; }` inside a `min-width` media query regardless of source order, since two classes outrank one — scope the "show" rule to the narrower media condition instead of trying to override it later.
- No `!important`. No inline styles. No hardcoded hex colors, px spacing, or font sizes inside component rules — always reference a token from §3.
- **Tinted/translucent token colors**: when a color needs partial opacity (e.g. a tinted cell fill), use `color-mix(in srgb, var(--token) X%, transparent)` rather than hand-converting the token to an `rgba()` triplet — keeps it tied to the token so it stays correct if the token value ever changes.
- **Shared components**: cross-section UI (currently just buttons: `.btn`, `.btn--primary`, `.btn--ghost`, `.btn--sm`, defined in a dedicated "Buttons" block right after Base/Reset) lives outside the per-page-section comment blocks and is reused across Nav/Hero/Pricing/Final CTA instead of redefining button styles per section. Reach for a shared component before duplicating an existing pattern like this one.
- **Scroll Reveal** (shared utility, own CSS block right after Buttons): any element with `class="reveal"` + `data-reveal` fades in and rises when it scrolls into view. Applied to the hero visual, the Social Proof container, every section `<h2>`, every feature/step/testimonial/pricing card, the pricing intro and toggle, and the Final CTA container. Rules:
  - The hidden state is scoped under `.has-reveal` (added to `<html>` by `main.js` only when IntersectionObserver exists **and** `prefers-reduced-motion` is not `reduce`). Never hide `.reveal` content unconditionally, or no-JS users would see a blank page.
  - It animates the individual `translate` property, **not** `transform`, so it composes with components that already use `transform`. The featured Pro card's `translateY` lift is the case that would otherwise be wiped out.
  - Sibling `[data-reveal]` elements sharing a parent are staggered 100ms apart via a JS-set `--reveal-delay` custom property, so card rows cascade.
  - `.has-reveal .reveal` sets `transition` at two-class specificity, which overrides a component's own `transition` declaration. If a revealed component later needs a hover transition, include those properties in a modifier rather than expecting both to merge.
- **`display` vs. `[hidden]`**: setting `display: flex/grid` on a class overrides the browser's built-in `[hidden] { display: none }`. Any element JS shows/hides with the `hidden` attribute needs an explicit `.block__el[hidden] { display: none; }` rule (see `.modal__view[hidden]`).
- **Section background rhythm**: long single-page sites need visual segmentation without hard dividers. Sections alternate `--bg-base`/`--bg-surface` down the page (Features on base, How It Works on surface, Testimonials on base, Pricing on surface, Final CTA on elevated) — this is literally what the `--bg-surface` token's documented purpose ("Card / section background") is for. Keep this alternation when adding/reordering sections.
- **Circles are the one exception to "always a token"**: `border-radius: 50%` for a circular avatar/badge isn't a magic pixel value — it's a proportional relationship that produces a circle at any size, not a hardcoded dimension — so it doesn't need (and can't sensibly use) a `--radius-*` token.
- **Repeated inline SVG icons**: don't paste the same `<svg>` path markup at every call site (e.g. a checkmark used in 3 pricing feature lists × ~5 items each). Define it once as `<symbol id="icon-*">` inside a hidden sprite (`class="icon-sprite"`, `position: absolute; width: 0; height: 0; overflow: hidden;`) placed once near the top of `<body>`, then reference it per use with `<svg><use href="#icon-*"></use></svg>`. One-off icons (feature card icons, footer social icons) that only appear once don't need this — inline them directly.
- Use Flexbox/Grid for layout; avoid float-based layout entirely.

### JavaScript
- Vanilla ES6+, zero dependencies, zero build step (no bundler, no transpiler — code must run as-is in evergreen browsers).
- `<script src="js/main.js" defer>` in `<head>`.
- **Progressive enhancement**: the page must remain fully readable and navigable (including anchor-link nav) if JS fails to load. JS only enhances (sticky nav, mobile menu, typewriter, scroll reveal, billing toggle, trial modal, smooth scroll) — it must not be required for core content access. Without JS: all content is visible (no reveal hiding), pricing shows monthly prices with the toggle hidden, and the trial CTAs are inert buttons. That last one matches their earlier `href="#"` behavior, since no signup page exists to link to yet. Testimonials are static per §4 (no carousel) and ship with zero JS — don't add interactivity to a section the spec doesn't call for just because it's plausible; that's unused code (see Performance rule below).
- **Modules in `main.js`**, each a self-contained IIFE that bails out early if its hooks are missing: Sticky Nav → Mobile Nav Toggle (also adds `.js`) → Hero Typewriter → Smooth Scroll → Scroll Reveal (adds `.has-reveal`) → Pricing Billing Toggle → Trial Signup Modal. Animation modules (Typewriter, Scroll Reveal) check `prefers-reduced-motion: reduce` and do nothing when it's set; the modal's open animation is disabled in CSS under the same query.
- **Smooth scroll** (implemented): a single delegated-by-selector listener on every `a[href^="#"]` intercepts the click, `scrollIntoView({ behavior: 'smooth' })`s to the target, and — if the mobile nav dropdown is open — closes it and resets `aria-expanded`. Links with a bare `href="#"` (logo, footer placeholder links with no real destination yet) are deliberately skipped (empty `targetId` after `.slice(1)`), so they fall through to default anchor behavior instead of erroring on a missing target.
- Scope all DOM queries defensively (`querySelector` + null checks) since this is a single-page script with no framework guardrails.
- **DOM hooks**: JS attaches to elements via dedicated `data-*` attributes (e.g. `data-nav`, `data-nav-toggle`, `data-nav-menu`), never by querying BEM classes — keeps styling and behavior decoupled so CSS classes can change without breaking JS.

### Accessibility
- All interactive elements keyboard-navigable with a visible focus state using `--accent` (e.g. `outline: 2px solid var(--accent)`).
- Sufficient contrast per §3 color rules.
- `aria-label`/`aria-expanded` on the mobile nav toggle; landmark roles implicit via semantic HTML.
- Purely decorative inline SVG illustrations (e.g. the Hero mockup) get `aria-hidden="true"` on their wrapping element — the same intent as `alt=""` on a decorative `<img>`, applied to markup that isn't an `<img>`.
- **Verify contrast by measuring, not eyeballing.** "Looks readable" is not a check — the Nav/Hero contrast pairs looked fine and 34 of them still failed AA (see §3's contrast note). The reliable method: render the page, walk every element with direct text content, resolve its computed `color` against its nearest ancestor with a non-transparent `background-color`, compute the WCAG relative-luminance contrast ratio, and flag anything under 4.5:1 (or 3:1 for text ≥24px, or ≥18.66px at `font-weight: 700`+). Re-run after any token color change — a token edit can silently break contrast somewhere else on the page that looked unrelated.

### Performance
- No external font or icon CDNs unless explicitly justified — prefer system fonts and inline SVG icons. In practice this pushed every current visual (hero mockup, feature icons, social proof logos, testimonial avatars, social icons) to inline SVG or styled text instead of image files — there are currently zero `<img>` tags on the page, so the `loading="lazy"` rule below has nothing to apply to yet.
- Images: appropriate sizing/compression, `loading="lazy"` on below-the-fold images, whenever a real `<img>` (e.g. an actual product screenshot or photo) is eventually introduced.
- No unused CSS/JS shipped — every rule and function should map to something rendered on this page.

### Naming Conventions
- Files: lowercase, hyphen-separated (`main.js`, `styles.css`).
- CSS classes: BEM as above, section-prefixed where helpful (`.hero__title`, `.pricing__tier--enterprise`).
- IDs reserved for anchor-link targets (`#pricing`, `#features`) and for the associations HTML/ARIA can only express by ID: `<label for>`, `aria-labelledby`, `aria-describedby`, `aria-controls` (e.g. `#trial-name`, `#trial-email-error`, `#trial-modal-title`). Never used for styling or as JS hooks.

## 6. Explicitly Out of Scope

Do not introduce any of the following without an explicit request:
- A light mode, theme toggle, or `prefers-color-scheme` branching
- CSS or JS frameworks/libraries (Tailwind, Bootstrap, React, jQuery, etc.)
- A build pipeline (webpack, Vite, Sass compilation, etc.)
- Inline styles or inline scripts in `index.html`
- Additional pages beyond this single landing page
- Mixing HTML/CSS/JS concerns across files
