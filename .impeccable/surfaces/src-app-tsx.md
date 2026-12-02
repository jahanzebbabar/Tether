---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["index.html"]
---

# Landing page (single-page MVP)

Scope: the whole Tether MVP page: top bar, hero, credibility strip, session agenda with RSVP modal, students/companies split, partner modal, waitlist footer. Mode: **Persuade**.

Audience: Pakistani university students on phones from Instagram (primary, 375px first); company insiders and hiring teams (secondary). Action: Reserve Spot on a session; secondary: Partner With Us / Apply to Host. Proof: none real yet. Sessions, insiders and companies are fictional placeholders, labelled as a sample line-up and never presented as real partners or metrics.

Memorable moment: the agenda reads like a curated conference schedule, and an RSVP returns a ticket-style confirmation with the student's name and seat.

Unresolved: form backend destination, deploy target, real sessions, real Instagram handle.

## Direction contract

THESIS: Tether as a curated publication's programme: an editorial statement, then a hairline-ruled agenda of small rooms. It refuses the generic SaaS card grid and the 3-column event-card layout.

OWN-WORLD: Warm Alabaster canvas (#FAF9F6), white (#FFFFFF) elevated surfaces and modals, Deep Charcoal (#111111) headings, Slate Charcoal (#3F3F46) body, Warm Graphite (#52525B) metadata, Deep Cobalt (#1D4ED8, hover #1E40AF) primary actions with white text, amber only for seat scarcity (#D97706 mark on #FEF3C7, text #92400E for contrast), 1px #E4E4E7 hairlines and no drop shadows. Instrument Serif for display, with italics for rhythm; Plus Jakarta Sans for UI and body. Speaker chips are initials circles. Contained at max-w-5xl with py-24 between sections.

STORY: A student reads the statement (careers are built in the room, not at fairs), scans the agenda by track, sees the takeaway, the insider and the spots left, and reserves in under a minute. A company sees the charcoal block (pre-filtered talent, 60-minute high-signal format, zero recruiting noise) and applies to host.

FIRST VIEWPORT: Desktop: a sticky top bar (serif Tether wordmark with a cobalt dot; Upcoming Sessions / For Students / For Companies; a charcoal Partner With Us button). The serif headline at md:text-7xl sits across about eight columns, the left/centre statement, with a sub-paragraph, a cobalt Browse Upcoming Sessions button and an underlined "Host a session with your team →" link. A narrow right-margin note names the next session with its spots left and a "Reserve a spot" link. The hairline credibility strip closes the viewport. Mobile: the headline at text-5xl, then the sub, the CTA and the link; the margin note follows below.

FORM: seed: none (pinned). The user's words: "Completely redesign the existing Tether MVP frontend from scratch... editorial, high-craft community design system inspired by Leland, Luma, and Stripe Press", "Render events as structured editorial agenda rows (like Luma / conference schedules) separated by 1px hairlines", "Two-Tone Editorial Split", "instant ticket-style confirmation state". Signature interaction: agenda row hover shifts to white with a sharp cobalt left edge; tabs filter the agenda. Motion grammar: 150–200ms colour and edge transitions plus the dialog rising in; nothing else performs.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Recorded adaptations

- Scarcity text uses #92400E on #FEF3C7 (about 7:1). The brief's #D97706 is only about 2.9:1 on that surface, so it marks the dot and border, keeping the brief's own zero-low-contrast rule.
- Instrument Serif ships in a single weight, so the "bold serif" wordmark is set at a larger regular size rather than faux-bolded.
- Sample sessions are sized at 25–40 seats so the credibility strip's "25–40 seats per room" stays true of what the page shows.
