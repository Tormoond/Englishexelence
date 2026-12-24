---
name: Lingvaexcellence.
description: A bright, friendly online language school: white ground, one fresh green, rounded photo cards.
colors:
  ink: "#17201b"
  ink-2: "#4a554f"
  ink-3: "#6b766f"
  line: "#e3e7e4"
  paper: "#ffffff"
  paper-soft: "#f4f6f4"
  leaf-green: "#3fbf6b"
  button-green: "#1c7f46"
  button-green-press: "#166a3a"
  deep-green: "#1f7a43"
  green-tint: "#e7f7ec"
  mint: "#b9ecc9"
  error-red: "#c0392b"
typography:
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.6
rounded:
  sm: "10px"
  md: "12px"
  lg: "20px"
  xl: "28px"
  pill: "999px"
spacing:
  gutter: "clamp(16px, 4vw, 40px)"
  section: "clamp(72px, 9vw, 128px)"
  wrap: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.button-green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0 26px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.button-green-press}"
  button-primary-lg:
    backgroundColor: "{colors.button-green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0 40px"
    height: "56px"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0 26px"
    height: "48px"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 26px"
    height: "48px"
  language-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 16px 8px 8px"
  tag:
    backgroundColor: "{colors.green-tint}"
    textColor: "{colors.deep-green}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  segmented-tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "11px"
    padding: "12px 22px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "52px"
  photo-card:
    backgroundColor: "{colors.paper-soft}"
    rounded: "{rounded.xl}"
  social-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    size: "44px"
---

# Design System: Lingvaexcellence.

## Overview

**Creative North Star: "The Sunlit Classroom"**

A bright, open, friendly school. The page is white and the palest green-grey, with dark green-black ink and one fresh green. Photographs of real people carry the warmth, always shown in big rounded cards. One geometric sans, Manrope, does everything. Headings are heavy (700 to 800) and tightly tracked; body text is relaxed and generous.

Density is moderate. Sections breathe on a fluid vertical rhythm, and white and soft-grey bands alternate so the page reads as a series of calm rooms. Depth is mostly tonal: pale grey fills on white, white fills on pale grey, with one soft ambient shadow for lifted surfaces. The world turns away from the cream-and-serif "academy" look and from generic icon-card grids. Advantages are set as ruled typographic lists, not boxed tiles.

**Key Characteristics:**
- White and soft-grey ground, ink #17201b, a single green family for action and success.
- Manrope only, heavy display weights, negative tracking on headings.
- Generous radii: 28px photo cards, 20px panels, 12px controls, full pills for chips and tags.
- Mint highlight behind key words, on photos and in running text.
- Hairline borders (#e3e7e4) instead of shadows on controls at rest.

## Colors

One fresh green against crisp white, grounded by a near-black ink with a green cast.

### Primary
- **Button Green** (#1c7f46): fill for every primary action (Book a free trial, play button, plan badge) and the full-bleed trial-section band. It is dark enough to carry white text.
- **Button Green Press** (#166a3a): hover and press state of Button Green.
- **Leaf Green** (#3fbf6b): the brand green. It appears in the logo's second word, waveform progress, input caret, the focus treatment, and accent borders on selected or correct states. Never use it as a fill behind text.

### Secondary
- **Deep Green** (#1f7a43): text and icon strokes on green-tint surfaces (tags, ticks, selected options, success message), and the trial step numerals.
- **Green Tint** (#e7f7ec): quiet fill for tags, tick badges, selected options, the current nav item, and success feedback.
- **Mint** (#b9ecc9): highlighter. Use it for the rotating language word on the hero photo, the `mark` highlight behind words in running text, text selection, and ticks on the dark featured plan.

### Neutral
- **Ink** (#17201b): primary text, the dark button, selected segmented tabs, the featured plan card, and the footer ground.
- **Ink 2** (#4a554f): secondary copy, section intros, card descriptions.
- **Ink 3** (#6b766f): tertiary meta such as notes, per-unit labels, timestamps, and glossary translations.
- **Line** (#e3e7e4): hairline borders on chips, inputs, tabs, social buttons, plans and list rules.
- **Paper** (#ffffff): the page ground, and fills on cards placed over soft grey.
- **Paper Soft** (#f4f6f4): alternating section bands, and inner surfaces inside white panels (player, quiz options, glossary cells, teacher cards).
- **Error Red** (#c0392b): field error border and message text only.

### Named Rules
**The One Green Family Rule.** Every chromatic accent comes from the green family plus mint. No second hue appears except Error Red, which is limited to validation.

**The Two Greens Rule.** Button Green fills, and Leaf Green accents. White text sits only on Button Green, never on Leaf Green.

## Typography

**Display Font:** Manrope (with system-ui, sans-serif)
**Body Font:** Manrope (with system-ui, sans-serif)

**Character:** A single friendly geometric sans. Weight and tracking create the hierarchy, not a second family. Heavy weights read as confident and approachable rather than corporate.

### Hierarchy
- **Display** (700, clamp(2.5rem, 5vw, 4.25rem), 1.08, -0.035em): hero headline on the photo, in white. The Why-us intro uses the same size at 800.
- **Headline** (800, clamp(2rem, 4vw, 3rem), 1.12, -0.02em): section titles. Methods panel titles step down to clamp(1.5rem, 2.6vw, 2.125rem).
- **Title** (800, 1.375rem, 1.12): teacher names and plan names. List-item titles use 700 at 1.125rem.
- **Body** (400 to 500, 1rem, 1.6): running text. Intros run at 1.0625 to 1.1875rem in Ink 2, capped near 26 to 34em.
- **Label** (600 to 700, 0.8125 to 0.9375rem): nav links, chips, tags, form labels, badges. Labels use sentence case and are never uppercase-tracked.
- **Numerals**: prices at 800, 3.5rem, -0.04em, and every figure uses tabular numerals.

### Named Rules
**The Weight-Not-Family Rule.** Hierarchy comes from Manrope's weights (400 to 800) and negative tracking. Never introduce a serif or a second display face.

## Layout

Content sits in a centered wrap with a 1240px maximum width and a fluid gutter (clamp(16px, 4vw, 40px)). Sections use a fluid vertical rhythm of clamp(72px, 9vw, 128px), and section heads cap at 640px with a clamp(36px, 5vw, 56px) gap below. Backgrounds alternate between Paper and Paper Soft, and the trial band is Button Green.

Two-column splits are asymmetric (5fr/7fr, 5fr/6fr) or even (1fr 1fr) with clamp gaps. The teacher grid is a three-column staggered layout: the middle column drops by 96px. At 960px or narrower it becomes two columns with the even cards dropped by 56px, and at 640px or narrower it is a single column. The header is sticky at 80px (68px at 960px or narrower) and collapses to a hamburger with a full-width dropdown. Breakpoints are 1100px (header socials hide), 960px, and 640px.

## Elevation & Depth

The system is mostly flat with tonal layering. White surfaces sit on soft grey, or soft grey on white. A single soft ambient shadow lifts floating surfaces: demo panels, the scroll-down button, and teacher cards on hover. The trial form uses a deeper, green-tinted drop to separate it from the green band. Controls rest on hairline borders and never cast shadows, apart from the primary button's faint green glow.

### Shadow Vocabulary
- **Ambient** (`box-shadow: 0 10px 30px -12px rgba(23, 32, 27, .18)`): demo panels, the scroll-down button, teacher card hover.
- **Form Lift** (`box-shadow: 0 30px 60px -30px rgba(10, 50, 25, .5)`): a white form card sitting on the green band.
- **Button Glow** (`box-shadow: 0 8px 20px -10px rgba(31, 138, 76, .8)`): primary green button only.
- **Dropdown** (`box-shadow: 0 20px 30px -20px rgba(23,32,27,.25)`): the mobile nav sheet.

### Named Rules
**The Tonal-First Rule.** Separate surfaces with a Paper/Paper Soft swap or a hairline before reaching for a shadow. Shadows mark things that float.

## Shapes

Corners are soft and generous, and they scale with surface size: 28px on photo cards, plan cards and the hero; 20px on panels and the form; 16px on inner tiles; 12px on buttons, inputs and options; 10px on nav links and social buttons; full pills on language chips, tags and badges; circles on the play button, avatars, step numerals and tick badges. Borders are 1px hairlines on containers and 1.5px on interactive controls. One typographic exception: lead advantages carry a 3px Ink top rule, and list items carry a 1px Line top rule.

## Components

### Buttons
Tactile, confident, rounded rectangles.
- **Shape:** gently rounded (12px), 48px minimum height (56px for large).
- **Primary:** Button Green fill, white 700 text, padding 0 26px (0 40px large), faint green glow.
- **Hover / Focus:** fill darkens to Button Green Press over .2s on the shared ease. Active nudges down 1px. Focus shows a 3px Leaf Green outline offset 3px.
- **Dark:** Ink fill, white text, hover #2a362f.
- **Outline:** white fill, 1.5px Line border that turns Ink on hover.
- **Disabled:** 70% opacity with a progress cursor.

### Chips
- **Language chip:** white pill, hairline border, a 30px Green Tint circle holding the two-letter code in Deep Green, then the language name. On hover the border turns Leaf Green and the chip lifts 2px.
- **Tag:** Green Tint pill with Deep Green 700 text at 0.8125rem, used for teacher languages.
- **Badge:** Button Green pill with white text, pinned top-right of the featured plan.

### Segmented Tabs
A white 16px-radius track with a hairline border and 6px padding. Buttons are transparent with Ink 2 text, and the selected button is Ink-filled with white text (11px radius). The price period switch uses the same pattern, slightly tighter. On phones the track scrolls horizontally.

### Cards / Containers
- **Photo card:** 28px radius with clipped overflow. On hover the image scales 1.03 over .6s. Teacher cards add a Paper Soft body with 24 to 28px padding.
- **Plan card:** white, hairline, 28px radius, padding 36px 32px 32px. The featured plan inverts to Ink with mint ticks.
- **Demo panel:** white, 20px radius, Ambient shadow, clamp(20px, 3vw, 32px) padding, holding Paper Soft inner tiles (16px radius).

### Inputs / Fields
- **Style:** 52px tall, white, 1.5px Line border, 12px radius, Leaf Green caret, 700 labels above.
- **Focus:** border turns Leaf Green with a 4px rgba(63,191,107,.18) halo.
- **Error:** border and message turn Error Red, and the message is 600 at 0.875rem.
- **Option tiles:** radio choices rendered as 48px bordered tiles. Selected tiles show a Leaf Green border, a Green Tint fill and Deep Green text.

### Navigation
The logo is set as lowercase "lingva" plus "excellence" in Leaf Green, then a dot, at 700, 1.375rem, -0.03em. Nav links are 600, 0.9375rem, padded 8px 12px with a 10px radius. Hover fills Paper Soft, and the current link is Green Tint with Deep Green text. The header is 94% white with a backdrop blur and gains a hairline bottom border on scroll. Social buttons are 44px squares with a hairline border and a 10px radius.

### Hero Photo Card
The signature component. A rounded (28px) full-width photo, clamp(520px, 78vh, 760px) tall, sits on Paper Soft with an Ink gradient scrim from the left (from the bottom on phones). White display headline. The rotating language word is in Mint and slides vertically with a blur. A large primary button sits below, and a round white scroll-down button sits bottom-right.

### Tick List
Items are separated by a 12px gap and start with a 22px Green Tint circle holding a Deep Green check. Used for method features and plan inclusions.

## Do's and Don'ts

### Do:
- **Do** put white text on Button Green (#1c7f46) only, never on Leaf Green (#3fbf6b).
- **Do** show people in 28px-radius photo cards. Photography is the warmth of the system.
- **Do** alternate Paper and Paper Soft section bands to separate content.
- **Do** use Mint as a highlighter behind or on key words, not as a fill for large areas.
- **Do** use the shared ease `cubic-bezier(.16, 1, .3, 1)` at .2 to .6s, and collapse motion under reduced-motion.
- **Do** set every price and time in tabular numerals.

### Don't:
- **Don't** use the cream-and-serif "academy" look: no serifs, no cream grounds.
- **Don't** lay out benefits as a grid of identical icon cards. Use ruled typographic lists.
- **Don't** introduce a second accent hue. The green family plus mint is the whole palette.
- **Don't** put shadows on controls at rest. Hairlines carry the edges.
- **Don't** use uppercase-tracked labels or eyebrow text above headings.
