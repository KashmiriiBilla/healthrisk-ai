# Design Brief — Healthcare Risk Assessment

**Purpose**: Secure, data-focused healthcare risk assessment platform. Clinical trust requires refined, minimal UI with medical color language.

**Tone**: Professional, clinical, trustworthy. No decorative elements — information is the interface.

**Differentiation**: Blue-dominant medical palette with green/yellow/red risk coding. Clean card-based layout. Smooth transitions for form validation feedback. Mobile-first responsive — sidebar desktop, bottom nav mobile.

---

## Palette

| Role | OKLCH (Light) | OKLCH (Dark) | Usage |
|------|---------------|-------------|-------|
| Primary | 0.55 0.18 260 | 0.72 0.16 260 | Buttons, headers, interactive text. Medical trust blue. |
| Success/Low Risk | 0.6 0.19 142 | 0.68 0.18 142 | Green risk badge. Low glucose/BP/cholesterol. |
| Warning/Moderate Risk | 0.72 0.18 88 | 0.78 0.15 88 | Yellow risk badge. Moderate health metrics. |
| Critical/High Risk | 0.68 0.22 25 | 0.72 0.18 25 | Red risk badge. High glucose/BP/cholesterol. |
| Background | 0.98 0.01 240 | 0.12 0.01 240 | Clean white (light); dark slate (dark). Blue tint for subtle clinical feel. |
| Card | 1.0 0 0 | 0.15 0 0 | Pure white (light); true dark (dark). Patient data containers. |
| Foreground | 0.2 0.02 240 | 0.95 0.01 0 | Text. Dark blue (light); off-white (dark). |
| Muted | 0.92 0.01 0 | 0.25 0 0 | Secondary text, dividers, disabled states. |

---

## Typography

| Role | Font | Scale | Weight | Usage |
|------|------|-------|--------|-------|
| Display | General Sans | 32/40px | 700 | Page titles: "AI in Healthcare – Risk Assessment System" |
| Heading | General Sans | 20/24px | 600 | Card titles, section headers, patient names |
| Body | DM Sans | 14/16px | 400 | Form labels, patient data, table content |
| Mono | JetBrains Mono | 12px | 400 | Medical codes, lab values, timestamps |

---

## Structural Zones

| Zone | Background | Border | Depth | Notes |
|------|-----------|--------|-------|-------|
| Header/Nav | card (white/dark) | border-b (subtle blue) | shadow-sm | Logo + title. Sidebar or bottom nav per breakpoint. |
| Hero Section | background (blue-tinted) | none | flat | Hospital image + blue title text. Mobile: image height 40vh, desktop: 50vh. |
| Content Cards | card (white/dark) | border (blue-subtle) | shadow-md | Patient cards, risk reports. Gap between: 1rem (mobile), 1.5rem (desktop). |
| Form Inputs | input (background) | border (blue) | none | Validated input fields. Focus: ring (primary blue). |
| Risk Badges | inline-flex | rounded-full | flat | Low/moderate/high. Colored text + 15% colored background. |
| Footer/Actions | muted (light grey) | border-t (blue) | shadow-sm | Action buttons, exit link, timestamps. |

---

## Spacing & Rhythm

- **Mobile**: padding 1rem, gap 1rem, card padding 1.25rem, form field gap 0.75rem
- **Desktop**: padding 1.5rem, gap 1.5rem, card padding 1.5rem, form field gap 1rem
- **Type scale**: 12 / 14 / 16 / 20 / 24 / 32 px

---

## Component Patterns

| Component | Pattern | Interactive State |
|-----------|---------|-------------------|
| Button (Primary) | bg-primary text-white px-4 py-2 rounded-lg font-semibold | hover: opacity-90, active: scale-95 |
| Button (Secondary) | bg-secondary border border-border text-foreground | hover: bg-muted, active: scale-95 |
| Risk Badge | inline-flex px-3 py-1 rounded-full text-xs font-semibold | static — no hover |
| Card | bg-card border-border rounded-lg shadow-sm | hover: shadow-md (elevation) |
| Input Field | bg-input border-border rounded-md px-3 py-2 focus:ring-2 focus:ring-primary | focus: ring, invalid: red border |
| Nav Link | text-foreground hover:text-primary hover:bg-muted rounded-md px-3 py-2 | active: bg-secondary text-primary |

---

## Motion

| Trigger | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Page load | fade-in + slide-up on cards | 0.3–0.4s | cubic-bezier(0.4, 0, 0.2, 1) |
| Button hover | opacity-90, shadow lift | 0.3s | smooth |
| Input focus | ring pulse, border color shift | 0.2s | ease-out |
| Form validation | shake (if invalid), success pulse | 0.3s | ease-out |
| Modal open/close | fade-in/out + scale | 0.25s | ease-out |

---

## Responsive Breakpoints

- **Mobile (xs, sm)**: 100vw. Sidebar hidden. Bottom nav fixed (tab-based). Stack cards vertically. Single-column form.
- **Tablet (md)**: 768px. Collapsible sidebar. Cards side-by-side (2-col). Form 2-col grid.
- **Desktop (lg, xl)**: 1024px+. Sidebar always visible. Cards 3-col grid. Form wide layout.

---

## Accessibility & Constraints

- **Contrast**: AA+ throughout. Blue primary text on white background: 5.2:1. Always test labels vs. badge backgrounds.
- **Focus**: Ring (primary blue) on all interactive elements. Ring-offset: 2px.
- **Animations**: Respect `prefers-reduced-motion`. Disable slide-up/fade-in for users who opt out.
- **Risk badges**: Use color + text label (not color alone). Semantic HTML: `<span class="risk-badge-low">Low Risk</span>`.

---

## Signature Detail

**Blue homepage title text** — "AI in Healthcare – Risk Assessment System" rendered in bold General Sans, primary blue (0.55 0.18 260), with subtle text-shadow for depth on light background. Reinforces the clinical trust aesthetic and user memory.

**Risk color coding hierarchy** — Green (low, normal metrics), Yellow (moderate, warning), Red (high, urgent). Consistent across all risk indicators (badges, chart segments, row highlights). Not dependent on color alone — always paired with text labels.

---

## Anti-Patterns to Avoid

- ❌ Purple gradients or neon accents — medical contexts demand restraint
- ❌ Floating animations or bounce effects — too playful for clinical UI
- ❌ Opaque overlays or glass morphism — reduces information clarity
- ❌ All-caps labels — hard to scan in medical forms
- ❌ Rounded corners >12px everywhere — too soft for professional context
