# Design Brief

## Purpose & Tone
Productivity app for task management, habit tracking, and gamification. Tone: luxury dark minimalism with glassmorphism accents. Conveys calm focus and progression through clear visual hierarchy and restrained ornamentation.

## Aesthetic Direction
Deep dark mode optimized for reduced eye strain. Indigo/purple primary palette with warm gradient accents for gamification. Glassmorphism via backdrop blur, semi-transparency, and subtle borders — not gimmicky, but functional clarity.

## Color Palette

| Token | OKLCH | Purpose |
|-------|-------|---------|
| background | 0.13 0.01 253 | Page background, near-black |
| card | 0.17 0.01 253 | Elevated surface for content |
| primary | 0.65 0.18 272 | Indigo, interactive elements |
| accent | 0.75 0.15 280 | Light indigo, secondary interactions |
| chart-1 | 0.65 0.20 160 | Green, habit/success states |
| chart-2 | 0.72 0.22 100 | Yellow, medium priority |
| chart-3 | 0.68 0.17 140 | Emerald, low priority |
| destructive | 0.60 0.20 25 | Red, high priority |
| border | 0.22 0.02 280 | Subtle indigo-tinted border |
| foreground | 0.92 0.01 253 | Text, primary foreground |
| muted-foreground | 0.58 0.01 253 | Secondary text, disabled |

## Typography
| Layer | Font | Size | Usage |
|-------|------|------|-------|
| Display | Space Grotesk | 28–32px | Headlines, badges |
| Body | DM Sans | 14–16px | Content, UI text |
| Mono | JetBrains Mono | 12px | Metrics, timestamps |

## Structural Zones
| Zone | Treatment | Tone |
|------|-----------|------|
| Header | `glass` (bg-white/5, backdrop-blur-sm, border-white/10) | Floating, unified |
| Content Grid | `bg-card` cards with `shadow-glass` | Elevated from background |
| Bottom Nav | `glass-dark` with floating center button | Persistent, accessible |
| Modals | Full-screen overlay, `bg-card` panel | High emphasis |

## Shape Language
Rounded corners: `rounded-2xl` (default), `rounded-3xl` (large cards), `rounded-lg` (small buttons). Consistent border-radius creates unified geometric vocabulary.

## Spacing & Density
Mobile-first, max-width 480px. Baseline grid: 4px. Card padding: 16–20px. Spacing: tight (4px), compact (8px), comfortable (12px), generous (16–24px).

## Component Patterns
- **GlassCard**: `glass` class for semi-transparent container with blur effect
- **Priority Badge**: Color-coded (red/yellow/green/emerald) with gradient text
- **XP Badge**: `gradient-gamification` (yellow-to-orange) on `bg-card`
- **Habit Completion**: `gradient-success` (green) progress bar
- **Bottom Nav**: `glass-dark` with 5 icons, floating center action button

## Motion
- **Transition Default**: `transition-smooth` (0.3s cubic-bezier)
- **Float**: `animate-float` for floating elements (Pomodoro timer, suggestion card)
- **No jarring animations**: Prefer gentle easing over bouncy effects

## Constraints
- No generic purple gradients; indigo/purple tied to productivity focus
- Glassmorphism used intentionally on navigation surfaces only
- Rounded corners at 14–24px, never sharp (0px) or tiny (4px)
- OKLCH values explicit in CSS variables, never arbitrary color classes

## Signature Detail
Ambient indigo/purple gradient overlays on suggestion cards and modals create depth without adding visual noise. Gamification badges use warm yellow-to-orange gradient to create visual pop against cool dark background.
