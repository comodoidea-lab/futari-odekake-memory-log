---
name: ふたり日和 (Futari Biyori)
colors:
  surface: '#fff8f6'
  surface-dim: '#e8d6d3'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ee'
  surface-container: '#fceae7'
  surface-container-high: '#f6e4e1'
  surface-container-highest: '#f0dfdc'
  on-surface: '#221918'
  on-surface-variant: '#55423f'
  inverse-surface: '#382e2c'
  inverse-on-surface: '#ffedea'
  outline: '#88726e'
  outline-variant: '#dbc1bc'
  surface-tint: '#9a4337'
  primary: '#9a4337'
  on-primary: '#ffffff'
  primary-container: '#e67e6e'
  on-primary-container: '#611911'
  inverse-primary: '#ffb4a8'
  secondary: '#4a654f'
  on-secondary: '#ffffff'
  secondary-container: '#c9e7cc'
  on-secondary-container: '#4e6953'
  tertiary: '#745b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#cda72c'
  on-tertiary-container: '#4f3d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#ffb4a8'
  on-primary-fixed: '#400201'
  on-primary-fixed-variant: '#7c2d22'
  secondary-fixed: '#cceacf'
  secondary-fixed-dim: '#b0ceb4'
  on-secondary-fixed: '#062010'
  on-secondary-fixed-variant: '#334d38'
  tertiary-fixed: '#ffe08b'
  tertiary-fixed-dim: '#ebc246'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#584400'
  background: '#fff8f6'
  on-background: '#221918'
  surface-variant: '#f0dfdc'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  caption:
    fontFamily: Be Vietnam Pro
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
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  margin-mobile: 20px
  margin-desktop: 48px
  gutter: 16px
---

## Brand & Style
The design system is centered on the concept of "Gentle Togetherness." It targets couples who value intentional time, shared experiences, and the preservation of quiet, beautiful moments. The brand personality is warm, nostalgic, and approachable, functioning like a digital scrap-book that feels lived-in yet organized.

The aesthetic blends **Modern Minimalism** with **Tactile accents**. It avoids the sterile coldness of typical utility apps by using organic textures and hand-drawn flourishes. The goal is to evoke an emotional response of "calm excitement"—the feeling of planning a trip together or looking back at a cherished photo.

## Colors
The palette is inspired by natural ceramics and sun-drenched landscapes. 
- **Primary (Warm Coral):** Used for primary actions, active states, and emotional highlights. It signifies the energy of the couple.
- **Secondary (Sage Green):** Used for travel-related categories, nature tags, and success states. It balances the warmth of the coral with a grounding effect.
- **Background (Cream):** The "canvas" of the app. It is softer on the eyes than pure white, providing a paper-like quality.
- **Accents:** Occasional use of a soft amber or gold for "Stamp" highlights and special milestones.

## Typography
The typography uses a combination of **Plus Jakarta Sans** for its friendly, geometric clarity in headings and **Be Vietnam Pro** for its contemporary, warm readability in body text. 

For the Japanese implementation, **Noto Sans JP** should be used as the primary fallback, ensuring the "softened" character terminals match the English pairings. Headlines should feel spacious and inviting, while body text maintains a generous line height to ensure a "relaxed" reading experience. Use "Hand-drawn" font variants or SVG paths for occasional decorative sparkles or underlines near key headings.

## Layout & Spacing
This design system employs a **Fluid Grid** with generous margins to emphasize "Air" and "Space." 

- **Mobile:** 4-column grid with 20px side margins. Elements are typically full-width cards or 2-column icon grids.
- **Desktop:** 12-column grid centered with a max-width of 1200px.
- **Rhythm:** Use the 8px base unit. Vertical rhythm is intentionally loose (using `lg` or `xl` spacing between sections) to avoid a cluttered "utility" feel. 
- **Alignment:** Content is generally center-aligned for storytelling views (memories) and left-aligned for functional views (planning).

## Elevation & Depth
Depth is created through **Tonal Layers** and **Ambient Shadows** rather than harsh borders. 

- **Surface 1 (Base):** Warm Cream (#FCF9F3).
- **Surface 2 (Cards):** Pure White (#FFFFFF) to make photos and content pop.
- **Shadows:** Use extremely soft, low-opacity shadows with a slight hint of the primary color. For example: `0px 10px 30px rgba(230, 126, 110, 0.08)`.
- **Interactive Depth:** When a card is pressed, it should subtly scale down (98%) rather than increasing shadow, mimicking a physical press into a soft surface.

## Shapes
Shapes are highly rounded to maintain the friendly and safe atmosphere of the brand.
- **Standard Radius:** 16px (0.5rem base in tokens) for smaller cards and inputs.
- **Large Radius:** 24px (1.5rem `rounded-xl`) for main containers and hero imagery.
- **Buttons:** Fully pill-shaped for high-priority actions; 16px rounded for secondary actions.
- **Decorative:** Occasional organic, non-geometric "blob" shapes behind photos to emphasize the scrapbook feel.

## Components
- **Buttons:** Primary buttons use the Warm Coral (#E67E6E) with white text. Secondary buttons use a Sage Green tint with deep text. All buttons should have a subtle bounce animation on hover/tap.
- **Cards:** Memory cards feature a top-heavy layout for photography. They use the 24px corner radius and a light white background.
- **Input Fields:** Soft cream backgrounds with 1px Soft Grey borders that turn Coral on focus. Labels sit inside the padding for a compact, clean look.
- **Chips/Tags:** Used for "Vibe" or "Category" (e.g., #Relaxing, #Cafe). These use the Sage Green at 10% opacity with solid Sage text.
- **Stamp Icons:** Visited locations are marked with a custom "Stamp" component—a circular element with a jagged "postal" edge, using the Tertiary Amber color.
- **Accents:** Use a SVG "marker" underline for active navigation items to give a human, hand-drawn touch.