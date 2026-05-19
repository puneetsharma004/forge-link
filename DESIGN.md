---
name: Obsidian Flux
colors:
  surface: '#13131b'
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
  on-primary: '#1000a9'
  primary-container: '#8083ff'
  on-primary-container: '#0d0096'
  inverse-primary: '#494bd6'
  secondary: '#c8c6c9'
  on-secondary: '#303033'
  secondary-container: '#47464a'
  on-secondary-container: '#b6b4b8'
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
  secondary-fixed: '#e4e1e5'
  secondary-fixed-dim: '#c8c6c9'
  on-secondary-fixed: '#1b1b1e'
  on-secondary-fixed-variant: '#47464a'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb783'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#703700'
  background: '#13131b'
  on-background: '#e4e1ed'
  surface-variant: '#34343d'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.04em
  headline-xl:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

The design system is a high-performance, developer-centric aesthetic inspired by minimalist SaaS platforms and technical documentation. It targets professionals who prioritize efficiency, clarity, and precision. 

The style is **Modern Minimalism** with a focus on functional elegance. It utilizes high-contrast typography, a strictly disciplined color palette, and a "utility-first" visual language. The interface should feel like a precision tool: fast, unburdened by decoration, and inherently organized. Atmosphere is defined by deep canvases, razor-sharp borders, and purposeful pops of electric color to guide the eye toward primary actions.

## Colors

This design system utilizes a "Deep Dark" palette to reduce eye strain and maximize the impact of data visualizations.

- **Backgrounds**: The core surface is `#09090b`. Use slight variations for nested containers to create visual hierarchy.
- **Accents**: Primary actions and active states use **Electric Indigo** (`#6366f1`). This is the only high-chroma color allowed in the UI.
- **Borders & Dividers**: Use **Slate-800** (`#27272a`) for subtle containment. Borders should be thin (1px) to maintain a crisp, wireframe-like precision.
- **Text**: Primary content is `#fafafa` for maximum legibility. Secondary or "muted" content uses `#71717a`.

## Typography

The system uses **Geist** for its technical, grotesque-inspired clarity and neutral tone. It is paired with **JetBrains Mono** for labels, tags, and data points to reinforce the developer-focused aesthetic.

- **Headings**: Set with tight letter-spacing and heavy weights to create a strong visual anchor.
- **Body**: Generous line-height (1.5x) is required for long-form readability against the dark background.
- **Data/Labels**: Monospaced fonts should be used for all numeric data, status tags, and metadata to ensure alignment and a "technical" feel.

## Layout & Spacing

This design system follows a **4px baseline grid** for all spacing and layout decisions.

- **Grid System**: Use a 12-column fluid grid for desktop with a max-width of 1440px. 
- **Gutters**: Fixed at 24px to provide clear separation between data modules.
- **Container Strategy**: Modules (cards) should use `padding: 24px` (lg) to ensure content breathes.
- **Mobile Adaptation**: On mobile, margins shrink to 16px. Grids collapse to a single column, with vertical spacing maintained at 24px or 32px between sections.

## Elevation & Depth

Depth is conveyed through **Tonal Layering** rather than traditional shadows.

- **Level 0 (Base)**: `#09090b` - The main canvas.
- **Level 1 (Cards/Surface)**: `#09090b` with a `1px solid #27272a` border.
- **Level 2 (Popovers/Modals)**: Background `#09090b` with a slightly lighter border (`#3f3f46`) and a subtle 10% opacity white inner-glow.
- **Overlays**: Use a semi-transparent black backdrop (`rgba(0,0,0,0.8)`) with a `blur(8px)` effect to maintain focus on modals. 
- **Shadows**: Use a single, very subtle "ring" shadow for floating elements: `0 0 0 1px rgba(255,255,255,0.1), 0 10px 15px -3px rgba(0,0,0,0.5)`.

## Shapes

The shape language is disciplined and "sharp-rounded." 

- **Standard Radius**: 8px (0.5rem) for buttons, inputs, and cards. This creates a modern, slightly softened technical look without appearing "bubbly."
- **Small Radius**: 4px (0.25rem) for small tags, chips, or checkboxes.
- **Large Radius**: 12px (0.75rem) for large dashboard widgets or main content containers.
- **Interactive States**: Focus states should use a 2px offset indigo ring, maintaining the 8px corner radius.

## Components

### Buttons
- **Primary**: Background `#6366f1`, text `#ffffff`. Sharp 8px corners. No gradients.
- **Secondary**: Background transparent, border `1px solid #27272a`, text `#fafafa`.
- **Ghost**: No background or border. Text `#71717a`, turning `#fafafa` on hover.

### Input Fields
- Background `#09090b`, border `1px solid #27272a`. 
- Placeholder text in `#52525b`. 
- On focus: Border changes to `#6366f1` with no glow, just a crisp color change.

### Cards
- Border `1px solid #27272a`, background `#09090b`. 
- Header, Content, and Footer should be separated by thin `1px` horizontal lines in the same border color.

### Chips/Badges
- Small, uppercase, using **JetBrains Mono**. 
- Border `1px solid #27272a`, background `rgba(39, 39, 42, 0.5)`.

### Data Tables
- Row hover state: Background `#18181b`.
- Header text: Uppercase, 12px Mono, `#71717a`.
- Borders: Horizontal only, `#27272a`.