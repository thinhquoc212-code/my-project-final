---
name: Nexus Elite Design System
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#252525'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1b1b1b'
  surface-container: '#20201f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d0c6ab'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#999077'
  outline-variant: '#4d4732'
  surface-tint: '#e9c400'
  primary: '#fff6df'
  on-primary: '#3a3000'
  primary-container: '#ffd700'
  on-primary-container: '#705e00'
  inverse-primary: '#705d00'
  secondary: '#bdf4ff'
  on-secondary: '#00363d'
  secondary-container: '#00e3fd'
  on-secondary-container: '#00616d'
  tertiary: '#fff4f2'
  on-tertiary: '#680010'
  tertiary-container: '#ffcecc'
  on-tertiary-container: '#b91e2d'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe16d'
  primary-fixed-dim: '#e9c400'
  on-primary-fixed: '#221b00'
  on-primary-fixed-variant: '#544600'
  secondary-fixed: '#9cf0ff'
  secondary-fixed-dim: '#00daf3'
  on-secondary-fixed: '#001f24'
  on-secondary-fixed-variant: '#004f58'
  tertiary-fixed: '#ffdad8'
  tertiary-fixed-dim: '#ffb3b0'
  on-tertiary-fixed: '#410006'
  on-tertiary-fixed-variant: '#93001a'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353535'
  void-purple: '#8A2BE2'
  hextech-blue: '#0AC8B9'
  surface-deep: '#0F0F0F'
typography:
  display-lg:
    fontFamily: Anton
    fontSize: 72px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: 0.02em
  headline-xl:
    fontFamily: Anton
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Anton
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Anton
    fontSize: 28px
    fontWeight: '400'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  section-gap: 80px
---

## Brand & Style

This design system is engineered for the competitive world of League of Legends e-learning. The brand personality is **authoritative, high-octane, and premium**, catering to players who seek mastery and a professional edge.

The visual style is a fusion of **Corporate Modern** and **Esports High-Contrast**. It utilizes a deep dark mode foundation to minimize eye strain during long gaming sessions, punctuated by vibrant "Hextech" accents. The aesthetic relies on polished surfaces, sharp typography, and subtle glows that mimic the UI of modern competitive game clients.

**Key Stylistic Pillars:**
- **Esports High-Fidelity:** Polished gradients and glowing borders that evoke the feeling of a premium gaming dashboard.
- **Dynamic Energy:** Use of diagonal lines, italicized headers, and high-impact contrasts to suggest movement and progress.
- **Strategic Clarity:** Despite the gaming aesthetic, the information architecture remains clean and methodical, ensuring educational content is the primary focus.

## Colors

The palette is rooted in a "Deep Space" dark mode, using `#0F0F0F` for the deepest backgrounds to make the content pop. 

- **Primary (Gold):** Used for premium status, call-to-actions, and membership highlights. It symbolizes achievement and "Challenger" rank.
- **Secondary (Neon Blue):** Represents the "Hextech" technology of the game. Used for interactive elements, hover states, and navigational accents.
- **Tertiary (Red):** Reserved for urgent alerts, live status indicators (e.g., "Live Coaching"), and critical "Mastery" milestones.
- **Neutral:** A range of dark grays and off-whites (`#F1F1F1`) for maximum legibility against dark backgrounds.

## Typography

The typography system balances the raw impact of sports broadcasting with the precision of a technical manual.

- **Headlines:** Uses **Anton** for its condensed, impactful, and aggressive nature. Headlines should frequently use `uppercase` to mimic the dramatic "Victory/Defeat" screens of League of Legends.
- **Body:** **Hanken Grotesk** provides a clean, modern, and highly legible experience for long-form course descriptions and guides.
- **Data/Labels:** **JetBrains Mono** is used for technical stats (KDA, Win Rates, Gold per minute) to provide a "developer/analytic" feel that resonates with high-level strategists.

## Layout & Spacing

The layout follows a **Fluid 12-Column Grid** for desktop, transitioning to a **4-Column Grid** for mobile devices. 

- **Grid Philosophy:** Inspired by professional gaming dashboards, the layout uses generous padding within sections to prevent "visual clutter" and keep the focus on high-quality video thumbnails.
- **Vertical Rhythm:** Sections are separated by large gaps (`80px+`) to allow the dark background to act as a natural separator, creating a premium, cinematic flow.
- **Course Grid:** Course cards should be laid out in a responsive grid that shifts from 4 columns on large displays to 2 columns on tablets, and 1 column on mobile.

## Elevation & Depth

Depth is achieved through **Tonal Layering** and **Neon Glows** rather than traditional soft shadows.

- **Base Layer:** The deepest background (`#0F0F0F`).
- **Surface Layer:** Elevated containers use `#1B1B1B` with a subtle 1px border of `#252525`.
- **Interactive Depth:** When a card or button is hovered, it should emit a faint ambient glow (outer shadow) using the primary or secondary brand color with high blur and low opacity (e.g., `0px 4px 20px rgba(0, 229, 255, 0.2)`).
- **Glassmorphism:** Navigation bars and sidebars should use a subtle backdrop blur (12px) with a semi-transparent dark fill to maintain context of the background art.

## Shapes

The shape language is **Soft (0.25rem)**, leaning towards sharper, more aggressive corners to maintain the "serious" gaming tone. 

- **Standard Elements:** Buttons and input fields use a consistent `4px` radius.
- **Container Elements:** Large course cards or modals use `rounded-lg` (`8px`) to feel modern but structured.
- **Accents:** Use 45-degree clipped corners (chamfered edges) for decorative elements or "Live" badges to evoke military/sci-fi aesthetics common in League of Legends champion UI.

## Components

### Buttons & CTA
- **Primary:** Solid Gold (`#FFD700`) background with black text. On hover, apply a bright outer glow.
- **Secondary:** Transparent with a 2px "Hextech Blue" border. Use a slight gradient fill on hover.
- **Esports Detail:** Add a tiny triangle or chevron icon to buttons to suggest "Action/Start."

### Course Cards
- **Structure:** 16:9 Aspect ratio for thumbnails. The bottom 30% of the card uses a dark gradient overlay where the title and instructor info reside.
- **Hover:** The thumbnail should scale slightly (1.05x), and the border should transition from gray to the secondary brand color.

### Chips & Badges
- **Role Badges:** Use specific colors for roles (e.g., Green for Support, Blue for Jungle) using monospaced labels for a "stat" look.
- **Live Indicator:** A red dot with a "pulsing" animation for live coaching sessions.

### Input Fields
- **Style:** Dark backgrounds with a bottom-only border or a very subtle outline. Focus state should trigger a secondary color border glow.

### Progress Bars
- Use a thick, 8px bar with a gradient fill (from Secondary to Primary color) to visualize course completion or XP gain.