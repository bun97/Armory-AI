# Armory AI — Optimisation Changes

## SEO

### `index.html`
- Replaced placeholder title `"My Google AI Studio App"` with full product title
- Added `<meta name="description">`, `<meta name="keywords">`, `<meta name="robots">`, `<link rel="canonical">`
- Added complete Open Graph tags (`og:type`, `og:url`, `og:title`, `og:description`, `og:image`, `og:image:width/height`, `og:site_name`)
- Added Twitter Card tags
- Added `<link rel="icon">` favicon placeholder
- Added `<link rel="preconnect">` for Google Fonts (faster font load)
- Added JSON-LD structured data (`SoftwareApplication` schema with pricing offers)

### `app/layout.tsx`
- This file already contained metadata — it is now the single source of truth (the `index.html` now handles the actual `<head>` for this Vite/React SPA setup)

---

## Accessibility

### `app/page.tsx`
- Added `.skip-link` — a visually hidden "Skip to main content" link that appears on keyboard focus, allowing keyboard users to bypass the navbar
- Added `id="main-content"` to `<main>` so the skip link target works

### `app/globals.css`
- Added `.skip-link` styles (off-screen by default, slides in on `:focus`)
- Added `@media (prefers-reduced-motion: reduce)` — all animations/transitions respect this OS preference
- Improved `*:focus-visible` rule with explicit `border-radius`
- Added explicit focus-visible rules for `a`, `button`, `[role="radio"]`, `select`
- Added `box-sizing: border-box` reset
- Added `-webkit-font-smoothing` and `text-rendering` for better legibility

### `components/Navbar.tsx`
- Added **Escape key** handler to close the mobile menu
- Added **scroll lock** (`body.overflow = hidden`) while mobile menu is open
- Added **focus management** — first focusable element in mobile menu receives focus on open
- Changed `role="dialog" aria-modal="true"` on the mobile menu panel (it overlays content)
- Changed `aria-label` on hamburger button to reflect current state: `"Open navigation menu"` / `"Close navigation menu"`
- Replaced `data-active="true"` with `aria-current="true"` on active nav links (correct semantic)
- Extracted `closeMenu` as a `useCallback` to avoid recreation on every render
- Added `focusable="false"` on inline SVGs

### `components/Accordion.tsx`
- Wrapped each trigger in `<h3>` — accordion items must have heading-level buttons per ARIA authoring practices
- Used `useId()` for stable, unique `id`/`aria-controls`/`aria-labelledby` relationships (prevents duplicate IDs if multiple accordions render)
- Removed `role="presentation"` from container `<div>` (it was incorrect — the wrapper has no implicit ARIA role to suppress)
- Added `focusable="false"` on the chevron SVG

### `sections/Hero.tsx`
- Added `aria-label` on the status badge `<div>` (screen readers now read "Status: live production deploy")
- Added `role="presentation"` on the decorative illustration column
- Extracted `brandLogos` and `marqueeLogos` as module-level constants (no recreation on render)

### `sections/FAQ.tsx`
- Extracted `faqItems` as a module-level constant

### `sections/Footer.tsx`
- Replaced `<div>` copyright with `<small>` (semantically correct for legal/fine-print text)
- Added `focusable="false"` on decorative SVG
- Extracted `footerLinks` as module-level constant

### `sections/Pricing.tsx`
- Changed `role="group"` to `role="radiogroup"` on the billing cycle wrapper (correct ARIA role for a group of radio buttons)

### `src/main.tsx`
- Wrapped app in `<React.StrictMode>` to surface potential issues in development
- Added null-check guard on `#root` element with a clear error message

---

## Code Structure

- **Module-level constants** extracted from all components that were re-creating arrays on every render (`brandLogos`, `marqueeLogos`, `faqItems`, `footerLinks`, `featuresList` pattern already existed in Features)
- **CSS accordion animation** moved fully to CSS (`grid-template-rows: 0fr → 1fr`) — no `max-height` hacks, no JS-driven height calculation
- **Duplicate CSS variables** in `globals.css` — kept both `@theme` and `:root` blocks (required for Tailwind v4 + browser compatibility), but documented clearly
- **`useCallback`** added for `closeMenu` in Navbar to stabilise event handler reference
- All inline `focus:outline-none` without a `focus-visible` replacement have been paired with proper `focus-visible` styles
