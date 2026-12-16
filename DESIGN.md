# Mayank Pandey — Design System & Component Atlas (v1.0)

> A modern, minimal design system engineered for a **developer who designs**. Built around **Plus Jakarta Sans**, **Instrument Serif**, restrained neutrals, and a signature emerald green accent.

---

## 1. System Vision & Philosophy

### 1.1 Core Positioning
The system represents a high-performance web designer and full-stack software engineer. It bridges authoritative engineering craft with high-converting, editorial-grade visual design.

### 1.2 Guiding Design Principles
1. **Calm Atmosphere, Intentional Accents**: 90% of the interface remains quiet, neutral, and readable, allowing the signature green to carry strong semantic and conversion weight without visual fatigue.
2. **Editorial Character Without SaaS Cliches**: Replaces generic, repetitive bento-grid templates with structured card anatomies, generous whitespace, crisp 1px borders, and a single italic serif signature.
3. **Purpose-Driven Layout**: Every component has a job—guiding visitors seamlessly from social proof and live interactive demos into clear client conversion actions.
4. **Accessibility & Precision by Default**: WCAG AA contrast compliance, visible keyboard focus indicators, minimum 44px touch targets, and full `prefers-reduced-motion` support.

---

## 2. Design Tokens

### 2.1 Color Palette

#### Neutral Surface & Text Tokens
The neutral palette uses slate and cool-tinted grays to eliminate muddy or flat tones.

| Token Name | Hex Value | CSS Variable | Semantic Role |
| :--- | :--- | :--- | :--- |
| **Primary Text** | `#0B1720` | `--text` | Headings, dominant UI labels, high-contrast actions |
| **Secondary Text** | `#58656A` | `--text-2` | Body copy, secondary descriptions, metadata |
| **Muted Text** | `#7D898D` | `--muted` | Sub-labels, captions, inactive hints, uppercase eyebrows |
| **Canvas Background** | `#F7F8F7` | `--bg` | Primary page background |
| **Surface** | `#FFFFFF` | `--surface` | Primary card, input, and modal surfaces |
| **Surface Secondary** | `#F0F4F2` | `--surface-2` | Alternate container fills, subtle card insets |
| **Border** | `#E3E8E6` | `--border` | Default 1px subtle borders and dividers |
| **Border Strong** | `#D1DAD6` | `--border-strong` | Hover borders, active input outlines, secondary button borders |

#### Signature Green Tokens
The green palette provides brand recognition, focal energy, and high-intent conversion cues.

| Token Name | Hex Value | CSS Variable | Semantic Role |
| :--- | :--- | :--- | :--- |
| **Primary Green** | `#08B982` | `--green` | Primary CTAs, active indicators, brand dots, success states |
| **Bright Green** | `#41DFA9` | `--green-bright` | Button hover highlights, glowing atmospheric spots |
| **Soft Green** | `#E8FAF3` | `--green-soft` | Badge backgrounds, icon pill containers, tint highlights |
| **Dark Green** | `#087A5C` | `--green-dark` | Editorial serif accents, directional link text, icons on soft green |

#### Semantic State Tokens

| State | Hex Value | Text / Border | Background Fill | Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **Info** | `#3B82F6` | `#2159A4` | `#EDF4FF` | Informational callouts, technology tags |
| **Warning** | `#F59E0B` | `#965B00` | `#FFF5DE` | Advisory notices, status indicators |
| **Error / Destructive** | `#EF4444` | `#AD2C2C` | `#FFEDED` | Form errors, destructive actions, validation alerts |
| **Success** | `#08B982` | `#087A5C` | `#E8FAF3` | Confirmation badges, completed milestones |

---

### 2.2 Typography System

#### Font Families
- **Primary Workhorse Font**: `Plus Jakarta Sans`, system-ui, -apple-system, sans-serif
  - *Weights*: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold), 800 (ExtraBold)
  - *Role*: Headings, body copy, navigation, forms, buttons, and functional UI elements.
- **Editorial Accent Font**: `Instrument Serif`, Georgia, serif
  - *Style*: Italic (400)
  - *Role*: Signature words, editorial highlights, high-emotion display phrases.
  - *Golden Rule*: The serif should feel like a signature—never like a second UI language.
- **Code / Monospace**: `ui-monospace`, `SFMono-Regular`, `Menlo`, `Monaco`, `Consolas`, monospace
  - *Role*: Code snippets, technical tokens, implementation details.

#### Typographic Scale

| Level | Size / Line-Height | Weight | Letter-Spacing | Sample Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Hero H1** | `clamp(48px, 7vw, 84px)` / `0.99` | 800 | `-0.065em` | Hero section main headline |
| **Section Title H2** | `clamp(40px, 5vw, 58px)` / `1.03` | 800 | `-0.055em` | Major page section headlines |
| **Subtitle H3** | `clamp(30px, 4vw, 46px)` / `1.10` | 800 | `-0.045em` | Feature intro cards, major subsections |
| **Card Title H4** | `18px` – `24px` / `1.25` | 700 | `-0.03em` | Feature cards, pricing headers, service titles |
| **Body Large** | `18px` / `1.65` (28px) | 500 | `normal` | Hero subheadings, lead paragraphs |
| **Body Default** | `15px` – `16px` / `1.70` (26px) | 400 | `normal` | Standard paragraph copy, card descriptions |
| **Small** | `13px` / `1.50` (20px) | 400 | `normal` | Secondary card copy, form helpers, footer links |
| **Eyebrow / Meta** | `11px` – `12px` / `1.40` (18px) | 700 | `+0.13em` to `+0.16em` | Section numbering, uppercase categories |

---

### 2.3 Spacing, Radii & Shadows

#### Corner Radii
- `--radius-sm`: `10px` — Micro tags, small buttons, sub-inputs
- `--radius-md`: `16px` — Standard component cards, media thumbnails, state boxes
- `--radius-lg`: `24px` — Case study cards, pricing blocks, demo containers
- `--radius-xl`: `32px` — Major section shells (Hero container, scribble board)
- `--radius-full`: `999px` — Buttons, badge pills, avatar frames

#### Elevation & Shadows
- `--shadow-sm`: `0 4px 14px rgba(11, 23, 32, 0.05)` — Interactive cards on default hover
- `--shadow-md`: `0 12px 32px rgba(11, 23, 32, 0.08)` — Floating panels, demo cards, elevated states
- `--shadow-lg`: `0 24px 64px rgba(11, 23, 32, 0.12)` — Command hero shell, modal dialogs, browser mockups

#### Container Widths
- `--container`: `1180px` max-width with responsive fluid gutters (`min(calc(100% - 40px), 1180px)`).

---

## 3. Atmospheric Depth & Visual Effects

1. **Subtle Structural Grid**:
   - 14px (tight) or 38px/42px (expansive) linear grid overlay (`rgba(11, 23, 32, 0.04)` to `0.055`).
   - Gives structural architectural weight to empty sections without creating visual distraction.
2. **Soft Radial Glow**:
   - Subtle emerald glow (`rgba(8, 185, 130, 0.12)` to `0.22`) positioned behind featured device mockups and feature cards.
3. **Dark Hero Gradient Shell**:
   - `linear-gradient(135deg, #07141b 0%, #0b2221 58%, #0d2f2a 100%)` paired with radial accents and a semi-transparent grid mask.
   - Reserved for high-impact hero sections and featured conversion modules.

---

## 4. Component Vocabulary & Patterns

### 4.1 Buttons
The button system adheres to a strict hierarchy:

| Variant | Styling | Usage |
| :--- | :--- | :--- |
| `btn-dark` | `#0B1720` background, `#FFFFFF` text, subtle elevation | **Primary Authority Action** (e.g. *"Let's Talk"*, *"View Case Study"*) |
| `btn-green` | `#08B982` background, `#06231A` text; hover `#41DFA9` | **High-Intent Lead CTA** (e.g. *"Start a Project"*, *"Book a Free Call"*) |
| `btn-light` | `#FFFFFF` background, `#E3E8E6` border, `#0B1720` text | **Secondary Exploration** (e.g. *"View My Work"*, *"Reset"*) |
| `btn-ghost` | Transparent background, `#087A5C` text, arrow hover | **Directional / Inline Link** (e.g. *"See services →"*) |
| `btn-icon` | 46px circular button, centered vector icon | **Micro-action target** (e.g. external link arrow, modal close) |

**Interaction Rule**: On hover, buttons lift by `1px` to `2px`, strengthen their drop shadow, and maintain smooth transition easing. Never make every button green.

### 4.2 Form Fields & Inputs
- **Base Metrics**: Minimum height `50px`, `12px` border-radius, `1px solid #D1DAD6` border, `15px` horizontal padding.
- **Focus State**: `border-color: #08B982` with an ambient glow ring: `box-shadow: 0 0 0 4px rgba(8, 185, 130, 0.12)`.
- **Error State**: `border-color: #F0A6A6`, ring `rgba(239, 68, 68, 0.06)`, accompanied by a dedicated `#EF4444` helper message.

### 4.3 Card Anatomy (Purpose > Shape)
Cards follow a strict four-step narrative structure:
```
┌────────────────────────────────────────────────────────┐
│ 01. VISUAL LAYER                                       │
│ High-fidelity preview, product UI mockup, or diagram   │
├────────────────────────────────────────────────────────┤
│ 02. METADATA                                           │
│ Category eyebrow, client tag, date, or status badge    │
│ 03. OUTCOME STATEMENT                                  │
│ High-impact title & measurable result description      │
├────────────────────────────────────────────────────────┤
│ 04. ACTION                                             │
│ Singular, unambiguous path (e.g., "View case study →") │
└────────────────────────────────────────────────────────┘
```
- **Horizontal Content Pattern**: 140px thumbnail + metadata + outcome title + trailing icon button. Ideal for secondary tools and client work rosters.
- **Service Pillar Cards**: Soft green icon box (`42x42px`, `#E8FAF3` fill, `#087A5C` stroke) + card title + concise copy + green link.

### 4.4 Social Proof & Commercial Patterns
- **Metric Strip**: Dense 4-column border-separated summary bar (`20+ Projects`, `3+ Years`, `99% Accuracy`, `Fast Performance`).
- **Avatar Group**: Layered 34px circular avatar cluster with 2px borders and client initials.
- **Minimal Pricing Blocks**:
  - `Launch (₹50k)`: Focused marketing site, clear deliverable list.
  - `Growth (₹1L+)` [Featured Dark Card]: High-converting product site, emerald badge, featured dark gradient styling.
  - `Product (Custom)`: Full-stack applications, custom architecture.
- **Project Timeline**: 4-week vertical execution rail (`Week 1: Discover → Week 2: Design → Week 3: Build → Week 4: Launch`).

### 4.5 Editorial Accents (The Human Layer)
- **Scribble Library**: Hand-drawn SVG arrows, underlines, and handwritten notes (`"systems > pages"`, `"clear"`, `"make it useful"`, `"ship it"`).
- **Rule**: Used strictly as marginalia or accent underlines to add human warmth and editorial polish. Never load-bearing UI.

---

## 5. Motion & Micro-Interactions

### 5.1 Motion Presets
- **Hover Lift**: `transform: translateY(-2px)`, subtle shadow expansion.
- **Pulse (`atlasPulse`)**: `1.8s` infinite ease-in-out scaling between `1.0` and `1.13` for attention badges.
- **Float (`atlasFloat`)**: `2.8s` gentle vertical drift (`-10px` to `+6px`).
- **Spin (`atlasSpin`)**: `3.4s` linear rotation for loading/refresh indicators.
- **3D Card Tilt (`data-tilt`)**: Subtle perspective rotation tracking pointer movement on desktop (`rotateX`, `rotateY` under `4deg`).
- **Animated Number Counter**: IntersectionObserver-driven cubic ease-out counting on scroll entrance.

### 5.2 Accessibility Rule
All animations must be wrapped in `@media (prefers-reduced-motion: reduce)` to disable non-essential motion and preserve instant visual presentation.

---

## 6. Responsive Breakpoint Strategy

| Breakpoint | Viewport Range | Layout Behavior |
| :--- | :--- | :--- |
| **Desktop** | `≥ 1100px` | Full 12-column atlas grid, split hero layouts, maximum visual density |
| **Tablet** | `760px – 1099px` | Grids collapse to 2 columns, browser mockups scale down, navigation preserved |
| **Mobile** | `< 760px` | Single-column flow, touch targets ≥ 44px, sticky header with mobile menu |

---

## 7. Governance & Design Rules (DOs & DON'Ts)

| Dimension | DO | DON'T |
| :--- | :--- | :--- |
| **Whitespace** | **DO: Generous**. Give headings and cards room to breathe before adding decorative elements. | **DON'T: Cramped**. Avoid packing multiple elements without adequate section padding (`104px`). |
| **Accent Color** | **DO: Restrained**. One primary green accent per visual cluster creates clear focal priority. | **DON'T: Overused**. Do not color every icon, card border, or badge in bright green. |
| **Button Hierarchy** | **DO: Lead with Dark**. Use `btn-dark` for primary actions and `btn-green` for focal conversion funnels. | **DON'T: All Green**. Never make all buttons on a screen green; it destroys visual scanning. |
| **Typography** | **DO: Strict Pairing**. Plus Jakarta Sans for UI; Instrument Serif italic only for signature words. | **DON'T: Second UI Language**. Never use the serif font for body copy, buttons, or navigation. |
| **Scribbles** | **DO: Accent Only**. Use hand-drawn SVGs to annotate or underline key phrases. | **DON'T: Load-bearing**. Never use scribbles as mandatory navigation or primary information holders. |
| **Shadows & Depth** | **DO: Purposeful**. Use soft, layered shadows on elevated cards and mockups. | **DON'T: Heavy Neumorphism**. Avoid deep, muddy glassmorphism shadows across every card surface. |
| **Motion** | **DO: Subtle & Purposeful**. Micro-lifts and smooth transitions under 300ms. | **DON'T: Distracting**. Avoid continuous bouncy animations that compete with readability. |

---

## 8. Technical Token Implementation

### 8.1 CSS Custom Properties (`src/index.css`)
```css
:root {
  /* Neutrals */
  --bg: #f7f8f7;
  --surface: #ffffff;
  --surface-2: #f0f4f2;
  --text: #0b1720;
  --text-2: #58656a;
  --muted: #7d898d;
  --border: #e3e8e6;
  --border-strong: #d1dad6;

  /* Greens */
  --green: #08b982;
  --green-bright: #41dfa9;
  --green-soft: #e8faf3;
  --green-dark: #087a5c;

  /* Semantics */
  --info: #3b82f6;
  --warning: #f59e0b;
  --error: #ef4444;
  --success: #08b982;

  /* Geometry & Elevation */
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 32px;
  --shadow-sm: 0 4px 14px rgba(11, 23, 32, .05);
  --shadow-md: 0 12px 32px rgba(11, 23, 32, .08);
  --shadow-lg: 0 24px 64px rgba(11, 23, 32, .12);
  --container: 1180px;

  /* Typography */
  --font-sans: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-serif: "Instrument Serif", Georgia, serif;
}
```

### 8.2 Tailwind Configuration Mapping (`tailwind.config.js`)
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        brand: {
          text: "var(--text)",
          "text-2": "var(--text-2)",
          muted: "var(--muted)",
          border: "var(--border)",
          "border-strong": "var(--border-strong)",
          green: "var(--green)",
          "green-bright": "var(--green-bright)",
          "green-soft": "var(--green-soft)",
          "green-dark": "var(--green-dark)",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
      },
    },
  },
};
```
