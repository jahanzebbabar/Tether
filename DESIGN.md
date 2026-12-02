---
name: Tether
description: Niche, skill-specific events connecting university students in Pakistan with industry insiders.
colors:
  paper: "#faf9f6"
  stock: "#ffffff"
  wash: "#f3f0e9"
  ink: "#141414"
  slate: "#5e5a54"
  line: "#e2ddd3"
  line-strong: "#cbc4b6"
  ghost: "#ebe7df"
  accent: "#b08a2e"
  accent-soft: "#efe4c8"
  error: "#b42318"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 10.6vw, 5.6rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 7vw, 3.6rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline-sm:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 6.4vw, 3.3rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  numeral:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "44px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "\"tnum\" 1"
  numeral-lg:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "\"tnum\" 1"
  title-lg:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title-xl:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  dialog-title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title-pass:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.015em"
  title-pass-lg:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "23px"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.015em"
  wordmark:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 600
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.55
  body-lg:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
  ui:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
  meta:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  caption:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
  stub:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.08em"
  strap-print:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "9px"
    fontWeight: 500
    letterSpacing: "0.22em"
rounded:
  none: "0px"
  focus: "2px"
  control: "3px"
  pill: "9999px"
spacing:
  hairline-gap: "3px"
  gutter-mobile: "16px"
  gutter-tablet: "24px"
  gutter-desktop: "40px"
  row: "32px"
  row-lg: "40px"
  section: "64px"
  section-lg: "112px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  input:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "48px"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  filter-chip-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
  pass-card:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 16px 16px"
  company-tag:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
    padding: "1px 6px"
  dialog:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    width: "34rem"
---

# Design System: Tether

## Overview

**Creative North Star: "The Badge Table on Good Paper"**

Tether reads like a well-made printed programme laid on the registration table of a small event: warm off-white paper, deep charcoal ink, generous whitespace, and every structure drawn with a 1px warm hairline rather than a shadow. The page is a ruled sheet. Sections, columns and rows are separated by hairlines that run to the container edges, and on desktop the 78rem column carries hairline side rules so the whole page sits inside a printed frame.

The event objects are paper too. The lanyard pass, the speaker badges, the seat grid and the printed confirmation pass are hairline-drawn white card stock on the warm page, with punched slots and clips drawn as hollow hairline lozenges. One muted mustard ochre is the only colour in the system. It marks what to do next (the primary action, the active filter, open seats on the next-event pass, the seat number on a printed pass) and identifies tracks through print treatment rather than hue.

Type is one family, Archivo, at normal width: semibold for headings and actions, medium for small labels and numerals, regular for reading. Display sizes are large and tight; everything else is calm. Motion is limited to the pass settling on its lanyard, the confirmation pass printing out of its slot, and dialogs rising into place.

**Key Characteristics:**
- Warm off-white paper ground, white card stock for passes, inputs and dialogs, a warm wash for recessed bands.
- 1px warm hairlines carry all structure; there are no drop shadows anywhere.
- One mustard ochre, always under charcoal text, never as text.
- Archivo at normal width; semibold headings, medium labels; no wide or black cuts.
- Square paper objects; only controls get a 3px corner, only filter chips are pills.

## Colors

A warm print palette: three paper tones, charcoal ink with one warm-grey secondary, two hairline weights, and a single mustard ochre.

### Primary
- **Mustard Ochre** (`accent`): fills the primary button, the active track filter, the active side of the mobile students/companies toggle, open seat cells on the next-event pass, the seat number on a printed pass, the waitlist success check tile, proof-strip bullets and the eng track band. It always carries charcoal ink (5.7:1). On paper it measures about 3:1, so it is never used as text or as the only cue for a text-sized element.
- **Ochre Wash** (`accent-soft`): text selection, the "few seats left" highlight behind the seat count, and selected partner-interest options. Charcoal on it is 14.6:1.

### Neutral
- **Warm Paper** (`paper`): the page ground, header, mobile menu and footer.
- **White Stock** (`stock`): passes, speaker badges, inputs, dialogs, company tags, hollow seat cells and the white ground under the striped and dotted track bands.
- **Linen Wash** (`wash`): the recessed waitlist band, the event summary box in the RSVP dialog, and the printer slot above the printed pass.
- **Charcoal Ink** (`ink`): all primary text, icons, the focus ring, secondary-button borders and the hover fill of every button (with paper text).
- **Warm Slate** (`slate`): secondary text, meta lines, hints, seat-count context and pass stubs; 6.5:1 on paper, 6.0:1 on wash.
- **Hairline** (`line`): section rules, the header rule, column rules and row dividers.
- **Hairline Strong** (`line-strong`): the outlines of paper objects (passes, badges, clips, straps, inputs, dialogs, unselected chips, the mobile menu button). Decorative only (1.7:1 on stock); it never carries meaning alone.
- **Ghost** (`ghost`): taken seats, kept visible as filled ghost cells so scarcity reads at a glance.
- **Error Red** (`error`): field errors and invalid input borders; 6.2:1 on paper.

### Named Rules
**The One Ochre Rule.** Ochre is the only hue. A new track, state or emphasis gets a print treatment of ochre (solid, hairline stripe, dot screen) or a charcoal treatment, never a new colour.

**The Ochre Under Ink Rule.** Ochre is a fill, never a foreground. Text, icons and numerals on ochre are charcoal; ochre never sets text on paper or stock.

## Typography

**Display Font:** Archivo (variable, self-hosted, with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Archivo
**Label/Mono Font:** Archivo; numerals use tabular figures where they count (dates, seats, pass numbers)

**Character:** A calm grotesk at normal width. Size and tight negative tracking make the headlines, not weight; small text stays unforced and readable.

### Hierarchy
- **Display** (600, clamp 2.5rem / 10.6vw / 5.6rem, line-height 1, -0.035em): the hero headline only.
- **Headline** (600, clamp 2.1rem / 7vw / 3.6rem, 1.04, -0.03em): section headings. **Headline Small** (600, clamp 2rem / 6.4vw / 3.3rem, 1.02): the waitlist band heading.
- **Numeral** (500, 44px, 56px from md, line-height 1, -0.03em, tabular): the day of month in event rows.
- **Title Large** (26px, 30px from sm, 1.08, -0.02em): the student and company column headings.
- **Dialog Title** (600, 26px form state, 28px confirmation, 1.02, -0.03em).
- **Title** (600, 22px, 26px from sm, 1.15, -0.015em): event row titles. **Pass Title** (600, 20px, 23px from sm, 1.18): titles on pass cards; the attendee name on a printed pass also sets at 20px.
- **Wordmark** (600, 21px, -0.025em), beside the mark.
- **Lead** (400, 16px mobile, 19px from sm, line-height 1.5 / 1.55, max 34rem): the hero subhead in slate.
- **Body** (400, 17px waitlist intro; 16px section intros and dialog intros; 15px value-split definitions and dialog copy; relaxed 1.625 leading, max 27-30rem): reading text, mostly in slate.
- **UI** (600, 15px, line-height 1): buttons. Nav links, the proof line and insider names also sit at 15px (medium for nav and proof, semibold for names).
- **Label** (600, 14px): form labels, filter chips, legends. 14px regular also sets event meta from sm up.
- **Meta** (400, 13px): event meta on mobile, seat counts, hints, role lines, filter status, copyright.
- **Caption** (500, 12px): company tags, badge initials, dt labels on the printed pass.
- **Stub** (500, 12px, uppercase, 0.08em, tabular): the dashed stub row at the foot of a pass ("Sample · next event", "Admit one", pass number).
- **Strap Print** (500, 9px, 0.22em, vertical): the TETHER lettering printed on the lanyard strap; aria-hidden, shown from sm up, never carries information.

### Named Rules
**The Normal Width Rule.** Archivo stays at normal width. Headings are 600, labels and numerals 500, reading text 400. No wide stretch, no 800/900 cuts.

**The Uppercase Belongs to the Stub Rule.** Uppercase tracked text lives on the pass stub (and the short month/weekday under a date numeral). It is not used as a label above headings.

## Layout

A single 78rem column, centred, with hairline side rules from lg up so the page reads as a framed sheet. Gutters step 16px / 24px / 40px (mobile, sm, lg). Section openings breathe: 64px top padding on mobile, 112px from sm. Content is ruled rather than carded: event rows are full-width bands divided by hairlines, with a 12-column grid at md (date 2, content 6, seats and action 4 behind a vertical hairline), 32px row padding rising to 40px at lg.

The hero is 7/5 on desktop: headline and actions on the left, the hanging pass on the right behind a vertical hairline. On mobile the thesis stacks above the pass and the hero actions move below it, so the next event's Reserve Spot stays in the first screen at 375px. The header is sticky at 64px with a single hairline beneath. Reading measures cap at 27-34rem. Breakpoints are Tailwind's defaults (sm 640, md 768, lg 1024).

## Elevation & Depth

Flat. Depth comes from paper tone and hairlines only: white stock sits on warm paper, the linen wash recesses a band, and a 1px strong hairline outlines every object that would elsewhere get a shadow. Dialogs lift with a charcoal backdrop at 35% and a hairline border; nothing casts a shadow.

### Named Rules
**The Hairline Not Shadow Rule.** Separation is a 1px warm line or a tone step. No box-shadow, no glow, no gradient fill on any surface. The only gradients are the repeating stripe and dot screens that print the product and business track bands.

## Shapes

Paper is square: passes, badges, dialogs, bands, seat cells and tags have no radius. Interactive controls get a barely-there 3px corner (buttons, inputs, menu button, partner-interest options, the Instagram link); filter chips are full pills, the one rounded silhouette, so they read as removable selections. Punched slots and clips are hollow hairline lozenges (full radius) drawn on the paper. Pass stubs use a dashed hairline as the tear line.

## Components

### Buttons
Quiet and flat, with ink as the shared hover.
- **Shape:** gently squared corners (3px), 1px border, 48px minimum height (44px in the header), 20px side padding, 15px semibold.
- **Primary:** ochre fill and ochre border with charcoal text. One primary per view region: Reserve Spot, Explore, Join Next Event, Get early access, Find your room, form submits.
- **Secondary:** transparent with a charcoal 1px border and charcoal text. Used for the repeated Reserve Spot in event rows, partner actions and Done.
- **Hover / Active:** both fill charcoal with paper text; a 1px press-down on active; 200ms ease-out. Disabled drops to 55% opacity.
- **Focus:** the global 2px charcoal outline at 3px offset.

### Chips
- **Style:** track filters are 44px pills, transparent with a strong hairline and charcoal 14px semibold text, carrying a small track swatch.
- **State:** active fills ochre with an ochre border and charcoal text; inactive hover darkens the border to charcoal.

### Cards / Containers
- **Corner Style:** square.
- **Background:** white stock on paper; wash for recessed summary boxes.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px strong hairline outside, 1px hairline for internal dividers.
- **Internal Padding:** 16px on mobile, 20px from sm.

### Inputs / Fields
- **Style:** white stock, 1px strong hairline, 3px corners, 48px tall, 14px side padding, 16px charcoal text, warm-grey placeholder (#6f6a62, 5.4:1). Labels sit above in 14px semibold; hints in 13px slate.
- **Focus:** border and a 2px outline turn charcoal.
- **Error / Disabled:** border and outline turn error red, with a 13px medium red message below linked by aria-describedby.

### Navigation
Sticky paper header with one hairline below. Wordmark left; 15px medium links that underline on hover; secondary Partner and primary Join Next Event at 44px. Below lg a 44px hairline-outlined menu button opens a paper panel of 56px hairline-ruled rows with arrow icons and a full-width secondary partner button.

### Lanyard Pass (signature)
A hairline paper pass hanging from a white strap (printed TETHER lettering from sm up) and a hairline clip. Top to bottom: a punched-slot lozenge, an 8px track band between hairlines, the title, an icon meta line, then content divided by hairlines (insider badges, seat cells, full-width primary button), ending in a dashed-hairline stub in uppercase slate. It settles 6px into place on load. On RSVP confirmation the same pass prints out of a linen slot, clipping in from the top over 0.9s, with the attendee name and an ochre seat number.

### Speaker Badge
A 40x48 hairline mini-badge (slot, track band, initials in 12px semibold) beside the insider's name (15px semibold), role in 13px slate and the company in a square white hairline tag.

### Seat Cells
A grid of square cells with 3px gaps: taken seats are filled ghost, open seats are hollow white cells with a 45% charcoal hairline, or ochre fills on the next-event pass. Five or fewer left puts the count on an ochre wash.

### Track Marks
One ochre in three print treatments: solid (Engineering & AI), a 1.5px 45-degree hairline stripe on white (Product & Design), a 5px dot screen on white (Business & Growth). Used as swatches, pass bands and column top bands.

## Do's and Don'ts

### Do:
- **Do** build every surface from paper, stock and wash, separated by 1px `line` or `line-strong` hairlines.
- **Do** put charcoal text on every ochre fill, and keep ochre to actions, active selection, open seats and track marks.
- **Do** express a new track or state as an ochre print treatment or a charcoal treatment.
- **Do** keep headings at 600 and labels at 500, letting size and tight tracking carry hierarchy.
- **Do** keep paper objects square and give controls the 3px corner.
- **Do** use tabular figures for dates, seat counts and pass numbers.

### Don't:
- **Don't** use ochre as text or as an icon colour on paper; it is about 3:1.
- **Don't** add drop shadows, glows, gradient fills or dark sections.
- **Don't** introduce a second accent hue.
- **Don't** use Archivo's wide widths or 800/900 weights.
- **Don't** set uppercase tracked labels above headings; uppercase is for the pass stub.
