---
name: Obsidian Precision
colors:
  surface: '#1b1b23'
  surface-dim: '#13131b'
  surface-bright: '#393841'
  surface-container-lowest: '#0d0d15'
  surface-container-low: '#1b1b23'
  surface-container: '#1f1f27'
  surface-container-high: '#292932'
  surface-container-highest: '#34343d'
  on-surface: '#e4e1ed'
  on-surface-variant: '#c7c4d7'
  inverse-surface: '#e4e1ed'
  inverse-on-surface: '#303038'
  outline: '#908fa0'
  outline-variant: '#464554'
  surface-tint: '#c0c1ff'
  primary: '#c0c1ff'
  on-primary: '#0d0096'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#4fdbc8'
  on-secondary: '#003731'
  secondary-container: '#04b4a2'
  on-secondary-container: '#003f38'
  tertiary: '#ffb783'
  on-tertiary: '#4f2500'
  tertiary-container: '#d97721'
  on-tertiary-container: '#452000'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#71f8e4'
  secondary-fixed-dim: '#4fdbc8'
  on-secondary-fixed: '#00201c'
  on-secondary-fixed-variant: '#005048'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb783'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#703700'
  background: '#13131b'
  on-background: '#e4e1ed'
  surface-variant: '#34343d'
typography:
  display:
    fontFamily: Geist
    fontSize: clamp(2.25rem, 1.2rem + 3.6vw, 4rem)
    fontWeight: '700'
    lineHeight: '1.08'
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Geist
    fontSize: 2.25rem
    fontWeight: '700'
    lineHeight: '1.15'
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Geist
    fontSize: 1.5rem
    fontWeight: '700'
    letterSpacing: -0.025em
  title:
    fontFamily: Geist
    fontSize: 1.25rem
    fontWeight: '700'
  body-lg:
    fontFamily: Geist
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.75'
  body-md:
    fontFamily: Geist
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: '1.75'
  body-sm:
    fontFamily: Geist
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: '1.75'
  label:
    fontFamily: Geist
    fontSize: 0.75rem
    fontWeight: '600'
  code:
    fontFamily: JetBrains Mono
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: '1.5'
rounded:
  sm: 0.25rem
  md: 0.5rem
  lg: 0.75rem
  xl: 1rem
  2xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-mobile: 20px
  stack-xl: 80px
  stack-lg: 48px
  stack-md: 24px
  stack-sm: 12px
---

## Brand & Style

This design system is engineered for a premium personal portfolio that communicates technical mastery and aesthetic discipline. It blends the structural rigour of developer-centric tools with the polished minimalism of high-end consumer hardware.

The style is defined by **High-Contrast Minimalism** and **Technical Glassmorphism**. It utilizes deep, ink-like backgrounds to make content appear as if it is floating on a dark void. Precision is conveyed through razor-sharp borders, subtle glows, and a meticulous attention to typography and alignment. The emotional goal is to evoke a sense of calm authority, projecting a professional who values both the code and the craft.

## Colors

The palette is rooted in a "Deep Dark" aesthetic. The foundation is a rich charcoal (#13131b), providing strong contrast for the off-white typography (#e4e1ed). 

- **Primary (Indigo):** Used for primary actions and focused states.
- **Secondary (Teal):** Used for success indicators, status badges, and technical highlights.
- **Surface Layers:** Secondary surfaces use a slightly lighter navy-charcoal (#1b1b23) to create depth without sacrificing the dark mood.
- **Accents:** Neon-adjacent hues are used sparingly as 1px "glow" borders or tiny pips of color to signify life and interactivity within a static layout.

- **Tints:** use the `-tint` (fill) and `-line` (border) tokens in `global.css`, which derive from the accent. Don't write the accent as raw `rgba()`.

## Typography

This design system uses **Geist** to achieve a technical, monospaced-adjacent feel while maintaining the readability of a premium grotesque. 

The hierarchy relies on significant scale differences between display text and body copy. Headlines should use tighter tracking (negative letter spacing) to feel cohesive and "locked-in," while labels and small captions should use increased tracking to maintain legibility and a sense of luxury. For code blocks and technical metadata, JetBrains Mono is the preferred utility face.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. Content is contained within a 1200px central column for desktop, ensuring readability and focus.

- **Grid:** A 12-column system is used for project galleries, while a simplified 2-column "asymmetric" split is used for hero sections (text vs. visual/code).
- **Rhythm:** Generous vertical whitespace (stack-xl) separates major sections to allow the design to "breathe."
- **Alignment:** Strict edge alignment is mandatory. Content should snap to the grid to reinforce the "technical clarity" of the brand.
- **Mobile:** Breakpoints at 768px (Tablet) and 480px (Mobile). On mobile, the 12-column grid collapses to a single column, and margins are reduced to 20px.

## Elevation & Depth

Hierarchy is established through **Tonal layering** and **Inner Glows** rather than traditional heavy drop shadows.

1.  **Base (Level 0):** The deepest charcoal (#13131b).
2.  **Surface (Level 1):** Cards and containers (#1b1b23) with a 1px solid border (#464554); dividers use white at 7% opacity.
3.  **Floating (Level 2):** Modals or active cards use a subtle backdrop blur (20px) and a slightly brighter top-border to simulate a light source from above.
4.  **Interactive Glow:** On hover, primary elements may emit a very faint, diffused indigo outer glow (blur: 40px, opacity: 15%) to indicate focus.

## Shapes

The shape language is **Soft-Geometric**. 

We avoid the "playfulness" of fully rounded pill shapes in favor of a 0.25rem (4px) or 0.5rem (8px) radius. This small roundness softens the brutalism just enough to feel modern and premium, while the sharp corners maintain a high-end, architectural precision. Large cards use `rounded-md` (8px), while buttons and chips use `rounded-sm` (4px).

## Charts

- Inline SVG and HTML rendered at build time in `src/components/charts/`; no chart library.
- Each chart is a `<figure>` with a visible caption and a text alternative. On project pages, data charts are followed by a "View data as a table" disclosure.
- Series differ by line style as well as colour (model solid teal, bookmakers dashed amber, coin flip dotted grey) and are labelled directly.
- Bars start at zero. Text never scales with the graphic and is at least 12px.
- Cards use the `compact` variant.

## Motion

Motion explains where you are and confirms what you pressed. Content is never hidden waiting to animate, and there are no scroll reveals.

- **Between pages:** the header holds still, its underline slides to the new section, and a project's title travels between its card and its page. Everything else fades out quickly, then in, so two pages of text never overlap.
- **Press:** every link and button responds. Buttons scale to 0.97, cards to 0.99, menu items brighten, text links dim.
- **Hover:** cards lift 2px and a soft indigo light follows the pointer. Arrows move, not the rows that hold them.
- **Timing:** `--duration-fast` 150ms for feedback and closing, `--duration-base` 250ms for state changes, `--duration-slow` 400ms for the phone menu and moving titles. Always ease out; never bounce.
- **Reduced motion:** movement is removed; colour and state changes stay.

## Components

Shared classes live in `global.css`: `.btn` (`--primary`, `--ghost`), `.page-header`, `.page-title`, `.page-lead`, `.group-label`, `.icon-tile`, `.chip`. Icons come from Lucide, not typed arrows. Touch screens of any width get 44px targets.

### Buttons
- **Primary:** Solid indigo background with deep indigo (#0d0096) text. No shadow, 4px border radius.
- **Secondary:** Ghost style. Transparent background with a 1px border (#A1A1AA at 20%). Subtle white text.
- **Refinement:** All buttons use a 150ms transition on hover, slightly increasing the border opacity or background brightness.

### Cards
- **Project Cards:** Deep charcoal background, 1px border. Feature an "Inner Glow" (a top-edge light stroke) to separate them from the background.
- **Glassmorphism:** Use for navigation bars and floating overlays. Background: `#0d0d15` at 85% with a `backdrop-filter: blur(16px)`.

### Inputs & Fields
- **Style:** Underlined or fully enclosed with 1px borders. Focus state changes border color to Primary Indigo with a 2px outer glow.
- **Typography:** Uses the `code` font-family for input text to emphasize the technical nature of the portfolio.

### Chips & Badges
- **Technical Tags:** Small, all-caps labels with a subtle background (`#111114`) and secondary teal text. 4px radius. Used for "Languages" or "Tools."

### Lists
- Clean, vertical lists with 1px horizontal dividers at 5% white opacity. Iconography should be thin-stroke (1.5pt) linear icons.