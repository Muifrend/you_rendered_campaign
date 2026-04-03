# You, Rendered — UI Design Spec

> This document covers visual and interaction design only. Copy, event logistics, and strategic decisions are handled in the main plan.

---

## 1. Design Foundations

### Color System

**Direction:** True black + acid green

| Token | Value | Usage |
|---|---|---|
| `--bg` | `#000000` | Page background |
| `--surface` | `#0a0a0a` | Cards, section backgrounds |
| `--border` | `#1a1a1a` | Dividers, card borders |
| `--text-primary` | `#ffffff` | Headlines, key copy |
| `--text-secondary` | `#888888` | Supporting text, labels |
| `--accent` | `#b8ff3c` | CTA glow, highlights, active states |
| `--accent-dim` | `rgba(184, 255, 60, 0.12)` | Subtle backgrounds, hover fills |

`#b8ff3c` is the **only** color on the page. Everything else is black, white, or grey. It reads as precise and builder-coded — the color of a terminal that actually works.

---

### Typography

**Direction:** Experimental or variable font with weight shifts

- **Display font:** A high-contrast or variable-weight typeface used for all section headlines. Weight shifts (thin → black) used as a motion device. Suggested candidates at build time: *Satoshi Variable*, *Cabinet Grotesk*, *Fraunces Variable*, or *Array*. Avoid anything commonly seen on student club sites.
- **Body font:** A refined, slightly tight sans-serif for body copy and labels. Should contrast with the display font without competing.
- **Monospace accent:** Used sparingly — event details, labels, small metadata. Reinforces the "builder" subtext without overdoing the hacker aesthetic.

**Scale (mobile-first):**

| Role | Size | Weight |
|---|---|---|
| Hero headline | `clamp(3rem, 12vw, 8rem)` | Variable — shifts during animation |
| Section headline | `clamp(2rem, 7vw, 4.5rem)` | 700–900 |
| Subheadline | `1.2rem` | 400 |
| Body | `1rem` | 400 |
| Label / metadata | `0.75rem` | 500, letter-spacing: 0.1em |

---

### Motion Principles

- **Hero:** Words fade and blur into focus, one phrase at a time. The headline assembles itself from nothing — not from a direction, just from clarity.
- **Scroll:** Sections fade and slide up as they enter the viewport. Stagger child elements 80–120ms apart for layered feel. No dramatic distances — translate Y by ~24px max.
- **No motion in the hero background.** The background is static. Motion is reserved for type and UI elements only.
- **Easing:** All transitions use a custom ease-out curve: `cubic-bezier(0.16, 1, 0.3, 1)`. Avoid linear or bounce.
- **Duration:** 400–700ms for reveals, 200ms for hover states.

---

### Buttons

**Style:** Sharp rectangle, no border radius.

- **Primary (Telegram):** Solid accent fill, black text. On hover: slight glow spread (box-shadow with accent color), 200ms transition.
- **Secondary (RSVP):** White outline, white text. On hover: white fill, black text.
- **Size (mobile):** Minimum 52px height, full-width or near-full-width on small screens.
- **Typography in buttons:** All-caps, tracked out at `0.08em`, medium weight.

---

### Background Treatment

**Hero:** Deep void. Single diffuse radial light source centered directly behind the headline — a large `radial-gradient` from `rgba(184,255,60,0.06)` at center to `transparent` at edges. Very subtle: it illuminates the text from behind the page rather than decorating around it. No animation. No particles. No texture overlay. The page feels like dark matter with one light source.

**Other sections:** Pure `#000`.

---

## 2. Section-by-Section Spec

---

### Section 1 — Hero

**Goal:** Instant awe. One action.

**Layout:**
- Full viewport height (`100svh`)
- Content vertically centered, left-aligned with generous horizontal padding
- No navbar. No logo lockup. No clutter above the fold.

**Visual elements:**
- Background: near-black with a single ghost-radial behind the text (see above)
- Subtle grainy texture overlay at very low opacity (~3–5%) for tactility
- No images, no illustrations

**Content order (top to bottom):**
1. A small label or overline — one line, monospaced, low opacity (e.g. an ambiguous tag that doesn't over-explain)
2. Main headline — large, variable weight
3. One-line subheadline — quiet, secondary color
4. Primary CTA button (Telegram) — below the subheadline, with some breathing room

**Headline entrance animation:**
- Words fade and blur into focus sequentially
- Each word or phrase starts at `filter: blur(12px); opacity: 0` and transitions to `blur(0); opacity: 1`
- Stagger: ~150ms between each word/phrase
- After headline resolves, subheadline fades in, then CTA slides up

**CTA:**
- Single button: Join Telegram
- Full width on mobile
- No secondary CTA here — RSVP appears at the bottom of the page only

**Scroll indicator:**
- A minimal downward cue at the bottom of the hero (e.g. a thin animated line, or a small arrow)
- Fades out on scroll

---

### Section 2 — Why Build a Personal Website

**Goal:** Make the viewer care. Identity-driven, not career-advice-y.

**Layout:**
- Stacked vertical blocks, each with a left-border accent line
- Each block: accent-colored 2px left border, headline phrase, one sentence of body copy
- Generous vertical spacing between blocks

**Visual treatment:**
- Background: `#000`
- Left border in accent color at ~60% opacity
- Section headline at the top, large, weight-shifted (thin to bold mid-word if variable font supports it)
- Content enters on scroll (fade + slide up, staggered per block)

**Content blocks (4–5 items):**
- Each block = one sharp idea, max two lines of body copy
- No icons, no numbers, no bullets — the left border is the only graphic element

---

### Section 3 — Why Now

**Goal:** Lower fear, create urgency. Friction-removal framing.

**Layout:**
- A bold single claim takes up most of the section
- Before/after contrast treatment: two short phrases, visually opposed

**Visual treatment:**
- "Before" phrase: secondary text color, smaller, possibly struck through or faded
- "After" phrase: white, large, full weight — feels like a correction or upgrade
- This contrast sits inside a section with a very faint horizontal rule above and below
- A short supporting line below the contrast pair (body size, secondary color)

**Animation:**
- "Before" phrase enters first (already dimmed)
- "After" phrase fades and blurs in directly over it, like it's replacing the old idea
- Supporting line slides up last

---

### Section 4 — What You Walk Away With

**Goal:** Make outcomes concrete.

**Layout:**
- Bold single-phrase list, no icons, high contrast
- Each outcome is one short phrase — max 6–7 words
- Left-aligned, large type, tight line-height
- Thin accent-colored number or dash prefix (optional, very small)

**Visual treatment:**
- Section headline at top
- Outcomes stacked with generous spacing
- Each outcome: white text, full weight
- On scroll, each outcome reveals one at a time (stagger ~100ms)

**Note:** This should feel more like a list of facts than a sales pitch. Sparse. Confident.

---

### Section 5 — Event Essentials

**Goal:** Remove friction without killing mystery.

**Layout:**
- A card that looks like a ticket or event pass
- Contained width (max ~420px on mobile, centered)
- Subtle border (1px, `--border` color), very slight inner shadow or glow on the card edge

**Card contents:**
- Event name: **You, Rendered** — in display font, reduced size
- Date: Monday, April 13
- Time: 5:30 PM → ~7:00 PM
- Location: Announced in Telegram (with a small Telegram icon or link)
- Bring: Your laptop
- Ticket-style detailing: a horizontal dashed divider mid-card, like a physical ticket perforation

**Typography inside card:**
- Labels in monospace, small, secondary color
- Values in display font, white
- The whole card feels archival and precise — like a boarding pass

**Animation:**
- Card fades in and very slightly scales up (1.02 → 1.0) on scroll entry

---

### Section 6 — Final CTA

**Goal:** Convert. Close with force.

**Layout:**
- Repeats the hero energy: same background style, same font scale, new copy
- A closing line (large headline), then stacked buttons below it
- Closing line should be a restatement or echo of the hero message — not new information

**Visual treatment:**
- Full-bleed section, same radial ghost-light behind the text as the hero
- Buttons stacked vertically (mobile): Primary (Telegram) on top, Secondary (RSVP) below
- Small quiet line of copy below both buttons — something like a reassurance or a final prod

**Button behavior:**
- Primary: full-width, solid accent fill, sharp corners, glow on hover
- Secondary: full-width, white outline, no fill, white text — fills white on hover with black text

---

## 3. Global UI Rules

**Spacing system:** Base unit of `8px`. Section padding: `80px` top/bottom on mobile, `120px` on desktop.

**Max content width:** `480px` on mobile (centered), `720px` on desktop for body content. Headlines can break out of this constraint.

**Dividers:** Use spacing, not horizontal rules, to separate sections. The only rule that appears is inside the event ticket card.

**No navbar.** No persistent header. No sticky elements except possibly the Telegram CTA after scrolling past the hero (optional — a floating pill button at bottom of screen, appears after 80% of hero has scrolled past).

**No footer.** The final CTA section is the last thing on the page.

**Cursor:** Default. No custom cursor — keep it fast and lightweight on mobile.

**Images:** None. The site is type, space, and light.

---

## 4. Responsive Behavior

This site is built mobile-first. Desktop is a bonus.

| Breakpoint | Notes |
|---|---|
| `< 480px` | Default. All specs above apply. |
| `480–768px` | Slightly larger type scale, more horizontal padding. |
| `> 768px` | Content max-width centers. Hero headline can grow larger. Ticket card stays contained. Stacked buttons may go side-by-side. |

---

## 5. What This Site Does Not Have

- No images or photography
- No navbar or header
- No footer
- No testimonials
- No gallery
- No setup instructions
- No logos (unless an event wordmark is created)
- No social links (except Telegram CTA)
- No cookie banners or modals
- No background video
- No carousel or slider
- No color changes between sections
