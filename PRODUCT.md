# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

HTML/CSS/JS built with Vite (user choice), laid out by the rules in `structure.md`. No framework, no backend.
Files: `src/index.html` (shell), `src/partials/` (one file per section), `src/css/`, `src/js/` (one behaviour per file), `src/img/`, self-hosted fonts in `src/fonts/woff2/`. Commands: `npm run dev`, `npm run build`.
`Cursors-variants.html` is a separate, reusable custom-cursor library + playground (not part of the shipped page).

## Users

People of all ages (children via parents, students, working adults) looking for online lessons in a foreign language, deciding whether to book a trial lesson. They browse on phones as much as on desktop; the user tests mobile down to 320px wide.

## Product Purpose

Lingvaexcellence. is an online language school. The site presents the languages, learning methods, teachers and prices, and collects trial-lesson sign-ups. Success = a visitor books a free trial lesson.

## Positioning

One school, eight languages: English, German, Czech, Spanish, French, Italian, Chinese, Japanese. Learning is organised by method: listening, reading, grammar, and conversation clubs (group of 4–6 learners, or individual). Every lesson is 50 minutes.

## Operating Context

- Visitors arrive on the landing page, scan methods/teachers/prices, and act through the trial form at the bottom (or the "Book a trial" buttons that jump to it).
- The four learning methods are reachable directly from the main navigation and switch the method panel on the page.
- Clicking a language chip pre-selects that language in the trial form.

## Capabilities and Constraints

- Lessons are 50 minutes; the free trial lesson is 30 minutes (level check, goals, plan).
- Trial sign-up form (`src/js/trial-form-handler.js`): name, language and one contact are required; the visitor chooses the reply channel (email, phone call, WhatsApp, Telegram). Level and format are optional. Clicking a price plan carries the plan and format into the form. Requests go to the school's inbox through a form service (user decision); **not connected yet**: until the form has an `action`, nothing is sent and the form says so.
- Pricing shown per 50-minute lesson, switchable Individual / Group club: single lesson, 10-lesson pack, 20-lesson pack. The figures (€25/22/19 individual, €12/10/9 group) are placeholders chosen for the page, **not confirmed by the user**.
- Must stay fast on mobile: self-hosted WOFF2 fonts, modern image formats with responsive sizes, deferred script. Keep new assets in that pattern.
- Motion (scroll reveals, parallax, carousel, card-shuffle deck, custom cursor) must respect `prefers-reduced-motion`; the custom cursor is mouse-only and never appears on touch devices.
- Mobile layouts are centred where the user asked for it (trial banner, footer).

## Brand Commitments

- Name: "Lingvaexcellence." — lowercase "lingva" + green "excellence" + trailing dot, with a dark rounded book-icon mark and the subline "Online language school".
- Colour scheme from the first build is binding: white / soft grey grounds, dark green-black ink, green accent family (button green, leaf green, mint). The user asked to keep it when the layout changed.
- Layout follows the user's second reference (a tutor-portfolio landing page): split hero with portrait in an organic blob, about strip, centred section headings, method cards, testimonials, dark CTA banner, simple footer. The first reference `Rectangle 12.jpg` set the original look and palette.
- Handwritten accents (Caveat) are part of the brand voice: rotating language word, "Speak fluently!", "Start your language journey today!".

## Evidence on Hand

- Reference image `Rectangle 12.jpg` (first look) and the user's Pinterest reference (second layout, not stored in the repo).
- **Everything below is sample content and must be replaced or confirmed before launch** (the page footer says so):
  - 6 teacher profiles (stock photos from Unsplash, invented names and bios).
  - 10 student reviews (invented quotes, stock avatars).
  - Prices, service terms ("at least 3 years of experience", 7:00–22:00 schedule, refunds, "we call you within 24 hours") and contact details (email, phone).
- No real testimonials, student numbers or press exist — do not invent counts like "1,000+ students".

## Product Principles

1. Make booking a trial lesson the easiest action on every screen.
2. Show real people: teachers are the product.
3. Be transparent about price and lesson length.
4. Fast and calm on a phone: content first, motion as polish, never a barrier.

## Accessibility & Inclusion

- Body text ≥ 4.5:1 contrast; white text only on the darker button green (#1c7f46), never on the light leaf green.
- Keyboard: method tabs, price switch, custom dropdowns, carousel and teacher deck are all operable with keys; visible focus rings.
- Reduced motion honoured everywhere; decorative elements are `aria-hidden`.
