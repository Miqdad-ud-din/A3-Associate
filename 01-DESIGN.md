---
name: Industrial Vitality
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#3d4947'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#6c7a77'
  outline-variant: '#bcc9c6'
  surface-tint: '#006a62'
  primary: '#006a62'
  on-primary: '#ffffff'
  primary-container: '#0fa89c'
  on-primary-container: '#003531'
  inverse-primary: '#5cdacd'
  secondary: '#4f5d85'
  on-secondary: '#ffffff'
  secondary-container: '#c2d1fe'
  on-secondary-container: '#4a5980'
  tertiary: '#835400'
  on-tertiary: '#ffffff'
  tertiary-container: '#cb8818'
  on-tertiary-container: '#432900'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#7bf6e9'
  primary-fixed-dim: '#5cdacd'
  on-primary-fixed: '#00201d'
  on-primary-fixed-variant: '#00504a'
  secondary-fixed: '#dae2ff'
  secondary-fixed-dim: '#b7c6f2'
  on-secondary-fixed: '#091a3d'
  on-secondary-fixed-variant: '#37466b'
  tertiary-fixed: '#ffddb5'
  tertiary-fixed-dim: '#ffb956'
  on-tertiary-fixed: '#2a1800'
  on-tertiary-fixed-variant: '#633f00'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
  petroleum-gradient-start: '#0FA89C'
  petroleum-gradient-end: '#1B2A4E'
  surface-dark: '#111B33'
  text-on-dark: '#FFFFFF'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Open Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Open Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Open Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  caption:
    fontFamily: Open Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  gutter: 24px
  margin-desktop: 80px
  margin-mobile: 20px
  section-padding: 120px
---

## Brand & Style
The design system is engineered to evoke **trust, stability, and industrial expertise**. As a B2B partner in energy supply and petroleum trading, the UI must feel authoritative yet forward-thinking.

The chosen style is **Corporate / Modern** with **Industrial Accents**. It balances high-density data presentation with clean, expansive layouts. We utilize geometric precision—specifically triangles and diamonds—to mirror the structural nature of the energy sector. The interface relies on deep navy foundations to establish "gravity" and reliability, contrasted by vibrant teal and amber to represent energy and action.

## Colors
The palette is rooted in the industrial sector's visual language:
- **Primary (Teal):** Used for primary branding, active states, and success indicators. It represents clean energy and innovation.
- **Secondary (Deep Navy):** The core structural color. Used for headers, footers, and "Hero" sections to provide a sense of corporate permanence.
- **Tertiary (Amber):** Reserved strictly for Call-to-Action (CTA) elements and critical alerts. Its high contrast against navy ensures immediate visibility.
- **Gradients:** Use the Teal-to-Navy gradient for large surfaces or section headers to add depth without sacrificing professionalism.

## Typography
The typography strategy prioritizes **legibility and hierarchy**. 
- **Headings (Montserrat):** A geometric sans-serif that feels architectural and bold. Use heavy weights for section titles to command attention.
- **Body (Open Sans):** Chosen for its excellent readability in long-form reports, contracts, and data tables. 
- **Letter Spacing:** Headlines should use slight negative tracking (-0.02em) to appear tighter and more impactful, while labels use increased tracking for clarity at small sizes.

## Layout & Spacing
The layout follows a **12-column Fixed Grid** for desktop to maintain a structured, organized appearance suitable for B2B.

- **Rhythm:** An 8px base unit drives all spacing. 
- **Sectioning:** Large vertical gaps (120px) separate major content blocks to prevent visual fatigue and emphasize the "clean" corporate aesthetic.
- **Geometric Patterns:** Use the triangle/diamond textures as low-opacity overlays (3-5% opacity) in the background of white sections, or as high-contrast dividers between the Navy and Teal sections.

## Elevation & Depth
Depth is handled through **Tonal Layers** and **Ambient Shadows**.
- **Cards:** Use a very soft, diffused shadow (`y: 4px, blur: 20px, color: rgba(27, 42, 78, 0.08)`) to lift them slightly off the neutral background.
- **Dark Mode Surfaces:** In Navy-colored sections, do not use shadows. Instead, use a "ghost border" (1px solid border at 10% white opacity) to define edges.
- **Interactivity:** Elements should subtly "lift" on hover by increasing shadow spread and shifting 2px upward.

## Shapes
In line with the industrial theme, we avoid "bubble" or overly organic shapes. 
- **Standard Corners:** An 8px radius is the default for buttons, inputs, and small components.
- **Container Corners:** Larger cards and modals use a 12px or 16px radius to soften the high-contrast professional look.
- **Angled Motifs:** Where possible, buttons or image masks may use a 45-degree clipped corner on one side to reinforce the geometric triangle theme.

## Components
- **Buttons:** Primary CTAs use the Amber (#F2A93B) color with white text. Secondary buttons use the Teal outline. Buttons must have a minimum height of 48px for a "substantial" industrial feel.
- **Cards:** White backgrounds with the 8px-12px rounded corners. Include a subtle Teal top-border (3px) to signify active or featured content.
- **Input Fields:** Use "Material-style" outlines in Navy-200. On focus, the border transitions to Primary Teal.
- **Chips/Tags:** Used for fuel types or status (e.g., "In Transit", "Crude Oil"). These should be rectangular with 4px rounding and use high-contrast text.
- **Data Tables:** High-density with Zebra-striping in light gray. Headers should be Navy with white text to provide a strong visual anchor for data.
- **Section Dividers:** Use a "Chevron" or "Triangle" cutout shape when transitioning from a Dark Navy section to a Light section to maintain the geometric brand narrative.