---
name: Client Operations Copilot
description: A restrained operations control plane for evidence-grounded customer triage.
colors:
  control-black: "#171717"
  paper-white: "#ffffff"
  quiet-canvas: "#fafafa"
  soft-surface: "#f5f5f5"
  hairline: "#e5e5e5"
  muted-ink: "#666666"
  action-blue: "#0068d6"
  verified-green: "#16784a"
  attention-amber: "#946200"
  blocked-red: "#b42318"
typography:
  headline:
    fontFamily: "Manrope Variable, Helvetica Neue, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope Variable, Helvetica Neue, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Manrope Variable, Helvetica Neue, sans-serif"
    fontSize: "10px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.1em"
rounded:
  control: "8px"
  surface: "10px"
  pill: "999px"
spacing:
  control: "8px"
  compact: "12px"
  panel: "20px"
  page: "36px"
components:
  button-primary:
    backgroundColor: "{colors.control-black}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.control}"
    padding: "0 13px"
    height: "36px"
  button-secondary:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.control-black}"
    rounded: "{rounded.control}"
    padding: "0 13px"
    height: "36px"
  card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.control-black}"
    rounded: "{rounded.surface}"
    padding: "20px"
---

# Design System: Client Operations Copilot

## Overview

**Creative North Star: "The Operations Control Plane"**

The interface should feel like a calm, trustworthy control surface: dense enough for technical work, but never visually noisy. Its hierarchy comes from alignment, borders, whitespace, and typographic weight rather than decorative effects. The Vercel dashboard is the confirmed visual reference: compact navigation, restrained grayscale surfaces, crisp controls, and information-first panels.

Color is reserved for meaning. Black establishes action and authority; blue identifies links and focus; green confirms verified or completed states; amber marks attention; red identifies blocked or unsafe states. The product remains explicit about synthetic data and approval boundaries.

**Key Characteristics:**

- Compact, high-signal dashboard density
- Flat neutral surfaces separated by hairline borders
- One clear primary action per decision point
- Status color used sparingly and semantically
- Responsive navigation that does not hide the core workflow

## Colors

The palette is an operational grayscale with narrow semantic accents.

### Primary

- **Control Black:** The primary action, strongest heading, and active authority color.
- **Action Blue:** Links and keyboard focus, never general decoration.

### Secondary

- **Verified Green:** Completed, trusted, or safely recorded states.
- **Attention Amber:** Conditions requiring review without implying failure.
- **Blocked Red:** Blocked work, invalid approval, or critical risk.

### Neutral

- **Paper White:** Main working surfaces and controls.
- **Quiet Canvas:** Sidebar and low-contrast page regions.
- **Soft Surface:** Hover, inset, and supporting regions.
- **Hairline:** Structural borders and dividers.
- **Muted Ink:** Supporting copy and metadata.

**The Semantic Accent Rule.** An accent must communicate a state, link, or focus condition; otherwise use the neutral palette.

## Typography

**Display Font:** Manrope Variable (with Helvetica Neue and sans-serif fallback)
**Body Font:** Manrope Variable (with Helvetica Neue and sans-serif fallback)
**Label/Mono Font:** Manrope Variable for labels; SFMono-Regular or Consolas for identifiers

**Character:** Manrope provides compact, legible geometry without making the interface feel generic. Weight and spacing create hierarchy while the size range stays deliberately narrow.

### Hierarchy

- **Headline** (700, 24px, 1.2): Page identity and selected customer.
- **Title** (600–700, 16–17px): Panel conclusions and action headings.
- **Body** (400, 11–13px, 1.5–1.6): Evidence, explanations, and guidance; long copy stays under roughly 68 characters.
- **Label** (700–800, 9–11px, up to 0.1em): Metadata and section labels; uppercase only for short operational labels.

**The Compact Hierarchy Rule.** Increase weight before increasing size; this is an operations console, not a marketing page.

## Layout

Desktop uses a fixed 248px navigation rail and a fluid workspace capped at 1440px. The top bar is 64px high and sticky. Primary content uses 36px page gutters, 20px panel gaps, and 12–20px internal spacing. Evidence uses a three-column grid when space permits, then collapses to one column below 1100px.

Below 820px, the sidebar becomes an off-canvas navigation panel and page gutters reduce to 16px. The selected customer, status, primary investigation action, and workflow progress remain visible in the first mobile viewport. Tables may scroll horizontally; primary workflow panels reflow vertically.

## Elevation & Depth

The system is flat by default. Borders, subtle tonal shifts, and content grouping establish depth. A single soft ambient shadow is reserved for the open mobile navigation overlay; cards and controls do not float at rest.

### Shadow Vocabulary

- **Overlay Ambient** (`0 10px 30px rgba(0,0,0,0.08)`): Only for temporary navigation or overlay surfaces.

**The Flat-by-Default Rule.** Permanent surfaces use borders and tonal separation; shadows indicate temporary elevation.

## Shapes

Controls use gently curved 8px corners, panels use 10px corners, and compact status badges use a full pill. One-pixel borders provide the recurring structural geometry. Circular shapes are reserved for marks, workflow steps, and compact state indicators.

## Components

### Buttons

- **Shape:** Compact controls with 8px corners and a 36px minimum height.
- **Primary:** Control Black with white text; used once per decision point.
- **Hover / Focus:** Primary darkens to black; all controls receive a 2px Action Blue focus ring with 2px offset.
- **Secondary / Quiet:** White surfaces with neutral borders; hover uses Soft Surface.

### Chips

- **Style:** Small pill with a one-pixel border and a pale semantic background.
- **State:** Color always maps to attention, blocked, verified, or informational meaning.

### Cards / Containers

- **Corner Style:** Gently curved panels with 10px corners.
- **Background:** Paper White on a white or Quiet Canvas field.
- **Shadow Strategy:** No resting shadow.
- **Border:** Hairline gray, with stronger neutral borders on controls.
- **Internal Padding:** 16–22px depending on density.

### Inputs / Fields

- **Style:** White background, 1px stronger neutral stroke, 8px corners, and compact 38px controls.
- **Focus:** 2px Action Blue outline with offset.
- **Error / Disabled:** Pale Blocked Red for errors; neutral gray fill and cursor change when disabled.

### Navigation

The active item uses a soft gray fill, stronger text, and no colored side stripe. Desktop keeps the navigation persistent; mobile removes it from the accessibility tree until the menu is opened and provides explicit open and close controls.

### Workflow Progress

Six numbered nodes show context, tickets, knowledge, draft, approval, and audit. Green marks completed stages, blue marks the current stage, and neutral gray marks future stages.

## Do's and Don'ts

### Do:

- **Do** keep primary actions visually singular and adjacent to the decision they advance.
- **Do** label evidence sources and separate trusted policy from untrusted record text.
- **Do** retain explicit prototype, approval, and external-side-effect boundaries in the interface.
- **Do** use compact spacing and hairline structure to support fast scanning.

### Don't:

- **Don't** add gradients, decorative illustrations, glass effects, or ornamental shadows.
- **Don't** use semantic colors as decoration or as large background fields.
- **Don't** make the interface resemble a marketing landing page.
- **Don't** hide approval requirements behind ambiguous button copy.
