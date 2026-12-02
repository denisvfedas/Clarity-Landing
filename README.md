# Clarity — Landing Page

Marketing landing page for **Clarity**, a SaaS product that replaces spreadsheets for mid-sized businesses. It keeps the familiar grid workflow and adds real-time collaboration, automation, and data integrity. The page's job is to turn visitors into trial signups.

Built with plain HTML, CSS, and JavaScript: no frameworks, no dependencies, no build step.

## Quick start

There's nothing to install. Open `index.html` in a browser, or serve the folder locally:

```bash
# Python 3
python -m http.server 8000

# or Node
npx serve .
```

Then visit <http://localhost:8000>.

## Project structure

```
/
├── index.html        # Markup only — no inline styles or scripts
├── css/
│   └── styles.css    # Single stylesheet, ordered to match the page sections
├── js/
│   └── main.js       # Vanilla JS, loaded with `defer`
├── assets/           # Images, icons, favicons
├── CLAUDE.md         # Full implementation spec and coding rules
└── README.md
```

## Page sections

1. **Nav**: sticky, with a background that appears on scroll and a hamburger dropdown below 768px
2. **Hero**: typewriter headline and an animated spreadsheet-grid mockup (inline SVG)
3. **Social Proof**: "Trusted by teams at" logo strip
4. **Features**: 4 cards
5. **How It Works**: 3 numbered steps
6. **Testimonials**: 3 quote cards
7. **Pricing**: Starter / Pro / Enterprise, with a **Monthly / Annual** toggle (annual saves 20%)
8. **Final CTA**
9. **Footer**

A **trial signup modal** (native `<dialog>`, asking for name and work email) opens from every "Start Free Trial" button.

> **Note:** the signup form has no backend yet. Submitting shows a success message but sends no data. The handler in `js/main.js` marks where the request should go.

## Interactive behavior

All of it lives in `js/main.js` as independent modules:

| Module | What it does |
|---|---|
| Sticky Nav | Adds a background and border once the page is scrolled |
| Mobile Nav Toggle | Accessible hamburger menu below 768px |
| Hero Typewriter | Cycles the headline ending: *chaos. → broken formulas. → version conflicts. → final_v3.xlsx.* |
| Smooth Scroll | Smooth scrolling for in-page anchor links |
| Scroll Reveal | Fades and slides content in as it enters the viewport |
| Pricing Billing Toggle | Switches prices between monthly and annual |
| Trial Signup Modal | Opens the form, validates input, shows a success state |

JS attaches to elements through `data-*` attributes (e.g. `data-trial-open`), never CSS classes, so styling can change without breaking behavior.

## Design system

The site is **dark mode only**, with a green accent. All values are CSS custom properties in `:root` at the top of `css/styles.css`.

| Token | Value | Use |
|---|---|---|
| `--bg-base` | `#0B0D12` | Page background |
| `--bg-surface` | `#12151C` | Cards, alternating sections |
| `--bg-elevated` | `#1A1E27` | Modals, elevated panels |
| `--text-primary` | `#F5F6F8` | Headlines, body text |
| `--accent` | `#15803D` | Buttons, borders, focus rings |
| `--accent-text` | `#4ADE80` | Green text and icons on dark backgrounds |

- **Spacing:** 8px grid (`--space-1` to `--space-12`)
- **Type:** system font stack, scale `--fs-xs` to `--fs-4xl`
- **Breakpoints (mobile-first):** 480px, 768px, 1024px, 1280px
- **CSS naming:** BEM (`.block__element--modifier`)

See [CLAUDE.md](CLAUDE.md) for the full token table and the reasoning behind the color choices.

## Accessibility

- Every text/background pair meets WCAG AA contrast, verified with an automated audit rather than by eye
- Semantic landmarks, one `<h1>`, and no skipped heading levels
- Fully keyboard-navigable, with visible focus rings
- Animations (typewriter, scroll reveal, modal entrance) turn off when the user's system asks for reduced motion
- **Progressive enhancement:** with JavaScript disabled, all content stays visible and anchor navigation still works

## Browser support

Current versions of Chrome, Edge, Firefox, and Safari. The page uses modern CSS (`color-mix()`, `:has()`, the individual `translate` property) and the native `<dialog>` element.

## Contributing

Read **[CLAUDE.md](CLAUDE.md)** before making changes. It is the source of truth for file structure, design tokens, section specs, and coding rules. In short:

- Keep HTML, CSS, and JS in their own files: no inline styles or scripts
- Use design tokens, never hardcoded colors, spacing, or font sizes
- No frameworks, libraries, or build tools
- Re-run the contrast check after changing any color
