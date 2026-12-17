# Design System

## Design Tokens (Direction C — Modern Minimal)

### Color Tokens
- **Background:** White (public), very light grey (CMS shell)
- **Surface:** White cards, 1px hairline border
- **Text Primary:** Near-black (#111827 family)
- **Text Secondary:** Grey (#4B5563 family)
- **Text Inverse:** White
- **Accent:** Amber/orange (#D97706 family) — CTAs, active states, focus rings
- **Accent Hover:** Darker amber
- **Border:** Light grey (1px hairline)
- **Border Focus:** Amber thick high-contrast ring
- **Status:** Light tint + darker hue (text + shape, never colour alone)
- **Error:** Red family
- **Success:** Green family
- **Warning:** Amber family
- **Link:** Amber/orange (underlined in body copy)

### Typography Tokens (Sans-serif only)
- **Font Family:** Sans-serif (candidate pending zero-budget verification)
- **Weights:** 400 regular / 700 bold
- **Sizes:** 12 / 14 / 16 / 20 / 24 px equivalent
- **Line Heights:** 1.25 headings / 1.5 body
- **Letter Spacing:** 0 (no tracking)

### Spacing Tokens (tight 4–8px grid)
- space-1: 4px
- space-2: 8px
- space-3: 12px
- space-4: 16px
- space-5: 24px
- space-6: 32px
- space-8: 48px

### Grid & Breakpoints
- Mobile: 320–767px
- Tablet: 768–1023px
- Desktop: 1024px+
- Container max width: 1200px

### Border Radius
- radius-none: 0px
- radius-tight: 4px equivalent

### Elevation
- shadow-none: None
- shadow-focus: Amber thick focus ring

### Motion
- motion-duration-fast: 150ms
- motion-duration-normal: 250ms
- motion-easing: Ease-out
- Respect prefers-reduced-motion

## Constraint
Design system tokens are approved for documentation only. No implementation without explicit approval.
