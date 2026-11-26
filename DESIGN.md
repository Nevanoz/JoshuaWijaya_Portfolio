# Design System

## Direction

Sunlit Field Studio is a light, image-led portfolio system. It combines a medium stone hero, strong late-afternoon photography, precise sans-serif typography, and one warm yellow accent. The overall effect is modern and technical without becoming cold or synthetic.

## Color

- Canvas: `oklch(0.94 0.008 95)`
- Surface: `oklch(0.975 0.004 95)`
- Stone hero: `oklch(0.42 0.012 85)`
- Graphite: `oklch(0.22 0.012 85)`
- Muted text: `oklch(0.43 0.014 85)`
- Hairline: `oklch(0.78 0.012 90)`
- Olive support: `oklch(0.49 0.055 120)`
- Sun yellow accent: `oklch(0.88 0.19 101)`

Yellow is the only interface accent. Tan leather and green foliage belong to photography, not additional UI accent roles. All text and controls must meet WCAG AA contrast.

## Typography

Use Geist Variable as the only primary family, with `font-display: swap`. Create contrast through weight, size, and the family's own italic style rather than mixing unrelated families.

- Display: 600 weight, `clamp(3.5rem, 8vw, 6rem)`, line-height 0.96, tracking no tighter than `-0.035em`.
- Section title: 560-620 weight, `clamp(2.4rem, 5vw, 4.5rem)`, balanced wrapping.
- Body: 400 weight, 1-1.125rem, line-height 1.6, maximum 68ch.
- Metadata: 500 weight, 0.78-0.88rem, normal sentence case.

## Layout

- Page maximum: 1440px with fluid gutters from 20px to 64px.
- Desktop hero: asymmetric 45/55 split, copy left and real workstation photography right.
- Hero fits inside the initial viewport and keeps both actions visible.
- Selected work begins with one wide flagship project, followed by an asymmetric exact-count project composition.
- Skills use open grouped typography rather than cards.
- Mobile collapses to one column below 768px, keeps the image below the copy, and preserves a single-line compact navigation trigger.

## Shape and Material

The system is predominantly sharp. Media and structural surfaces use 0-4px radius. Buttons may use 2px radius. Use hairlines or whitespace for grouping, not broad soft shadows or glass panels.

## Imagery

Hero photography uses a real, recreatable workstation: stone wall, dark desk, tan chair, monitor, laptop, keyboard, plant, and hard window light. Project media must be real screenshots, prototypes, or generated placeholders that can later be replaced with equivalent photography. Never use floating holograms, fake terminal frames, or decorative UI collages.

## Components

- Navigation: 64-72px, one line on desktop, compact overlay menu on mobile.
- Primary button: sun yellow fill, graphite text, explicit press state.
- Text link: graphite or current text color with a directional arrow and underline on focus or hover.
- Project feature: real image, title, role, short contribution statement, and a clear details action.
- Project dialog: native dialog semantics, centered origin, fast exit, body scroll lock, and return focus.
- Contact: one email action with LinkedIn and GitHub as secondary links. Phone and location remain private.

## Motion

- UI feedback: 120-180ms.
- Popovers and dialog: 180-240ms with `cubic-bezier(0.23, 1, 0.32, 1)`.
- First-load hero: short clip reveal for photography and 40-60ms text stagger.
- Project media: restrained 1.02 scale or crop shift on pointer hover only.
- No perpetual motion, bounce, `transition: all`, or animations on keyboard-initiated actions.
- Reduced motion keeps opacity and color feedback while removing displacement and clip choreography.

## Voice

Copy is concise, specific, and written in English. Avoid inflated claims, invented metrics, filler verbs, and vague phrases. Project descriptions distinguish the problem, Joshua's role, and the working result.
