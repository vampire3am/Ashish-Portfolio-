---
name: Ashish Upadhyaya Portfolio
description: Monochrome professional portfolio with expressive typography and a project-deck opening.
colors:
  ink: "#212121"
  paper: "#ffffff"
  soft: "#f6f6f6"
  muted: "#5e5e5e"
  line: "#d9d9d9"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(72px, 10.3vw, 178px)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(38px, 5vw, 72px)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: normal
  label:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: normal
  code:
    fontFamily: "Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: normal
rounded:
  card: "4px"
  menu: "30px"
  pill: "100px"
spacing:
  gutter: "4.2vw"
  mobile-gutter: "22px"
  section: "130px"
  mobile-section: "65px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "48px"
  button-inverse:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "48px"
  navigation:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.menu}"
    padding: "75px 32px 27px"
    width: "330px"
---

# Reference-directed portfolio

## Overview

**Creative North Star: "Type in motion, grounded in real work."**

The interface uses monochrome fields, normal-weight oversized type and generous space to introduce a professional whose work connects people and business technology. The reference's expressive scale and motion are the user-approved visual authority.

**Key Characteristics:**
- Oversized asymmetric typography.
- Quiet white and gray fields with a charcoal close.
- Compact capsule controls.
- Original project evidence and photography.

## Colors

Ink carries primary typography and controls. Paper provides the opening ground, soft separates editorial sections, muted supports secondary text, and line defines lists without enclosing cards. The contact section reverses ink and paper.

**The Monochrome Rule.** Hierarchy comes from scale, space, and tone rather than an accent color.

## Typography

Archivo provides display and headings; Public Sans handles body copy and controls. Both are self-hosted. Normal weight is central to the visual character. The hero exceeds the generic display ceiling by explicit user reference. At widths below 550px the hero uses 10.8vw with 1.23 line height; project and footer titles scale independently.

## Layout

Containers cap at 1600px; editorial sections cap at 1260px. The first viewport offsets three headline lines horizontally. Introduction and insight sections use two columns, becoming one below 550px. Project titles alternate sides. Career details use native disclosures. Breakpoints are 1800px, 800px and 550px.

**The Space Rule.** Give major sections generous separation while keeping captions and controls close to their subject.

## Elevation & Depth

The page is flat. Thin rules and tonal regions carry structure. Only the opening deck uses a soft directional shadow (0 20px 50px #0004). The menu's scrim dims the underlying page without adding decorative blur.

## Shapes

Pills identify compact actions. The expanded menu uses rounded corners, project lists stay unboxed, and opening cards have a restrained radius. Original rectangular imagery is preserved in editorial sections. The user-authorized AI-styled hero portrait is a transparent monochrome cutout, placed in the open lower-left area on desktop and stacked beneath the headline on mobile.

## Components

Primary and inverse pill buttons share shape and spacing. Hover shifts them slightly upward; keyboard focus uses an offset outline. The fixed menu expands from a capsule using clip-path, updates its label and expanded state, and closes on Escape, outside click or link selection.

Project rows and career entries use native details/summary behavior. The project-deck opening settles into a stack, drops cards sequentially and wipes away to reveal the headline. The settling overshoot is an intentional reference-backed exception to the detector's generic easing warning. Reduced-motion visitors skip it. A Replay intro control appears beneath the project list.

The user's later motion request extends the reference grammar: a small gray dot follows the pointer with delayed interpolation, individual hero letters stretch and rotate locally, and pill controls pull gently toward the pointer. Project images follow pointer exploration of project rows. The original editorial portrait has bounded desktop scroll parallax. Menu links reveal within their expanded panel; disclosures animate open and closed while retaining native summaries. Self-hosted Lenis (1.3.30, MIT) supplies smooth wheel and anchor scrolling. Touch scrolling stays native. Reduced-motion preferences remove spatial effects, and hidden tabs stop pointer animation. All preview and cursor layers ignore pointer input.

Project followers use a tall 4:5 viewport capped at 384px wide and 72vh high. A translucent centered pill labels exploration. Artworks exchange with directional vertical slides while the non-hovered titles dim. Premium AI concept images are explicitly user-authorized for project presentations, with provenance embedded and a small descriptive credit. They replace screenshot-style previews without altering factual descriptions.

Services use an expanding three-column layout at 992px and wider: the selected column receives half the width and each sibling a quarter. Column changes take 700ms; the active description follows with a brief delayed reveal. Pointer hover, click and keyboard focus all select a panel. Below 992px, panels stack and all descriptions remain visible. The reference explicitly supplies numbered service panels and overrides the generic avoidance of decorative numbering for this component.

Inner pages inherit the monochrome system with a restrained reading mode. They use a 1260px outer container, normal-weight Archivo page titles, a single thin heading rule, and a compact footer. Article body copy uses Public Sans at 17px with 1.9 line height and a maximum 72-character measure; mobile uses 16px. Consolas is reserved for actual command examples. Project detail pages pair concept artwork with documented contributions, stacking below 550px. The article contents control uses native details and anchor links.

Same-origin document navigation opts into native cross-document view transitions: a short upward exit and a 650ms masked arrival. Browsers without a cross-document transition get a bounded heading entrance. Reduced-motion preferences skip spatial movement. Reading content remains visible by default, and no link is delayed or replaced with a redirect to the old portfolio.

Certificate viewing is explicitly in-page: a native modal dialog presents an original certificate image on a quiet neutral canvas. The white toolbar contains the credential title, issuer, close action, Fit, zoom controls and an original-file download. The dialog uses 14px corners, a soft directional shadow and a dim scrim. Mobile preserves the same controls within a near-full-height panel. Escape and outside click dismiss it; native focus containment and focus return protect keyboard use. Original PDF and PNG downloads remain unchanged.

Project hover previews activate immediately without waiting for image decoding. Pointer movement and scrolling re-evaluate the hovered project so smooth scrolling cannot leave a row without its preview.

## Do's and Don'ts

### Do
- Do preserve the monochrome palette and normal-weight display type.
- Do use original professional images and factual project evidence.
- Do preserve native keyboard behavior and reduced-motion support.

### Don't
- Don't invent testimonials, projects, or professional claims.
- Don't reintroduce the rejected ivory and oxide visual identity.
- Don't apply the opening deck's shadow to ordinary content rows.

<!-- Reference and product constraints retained from the direction contract. -->

The user pinned https://www.patricktischendorf.de/ as the visual and motion authority on 2 December 2026, replacing the previous ivory/oxide direction. The live homepage remains the review checkpoint before expansion.

White and soft gray surfaces, near-black typography, self-hosted Archivo at normal weight. Very large asymmetric three-line hero, a small lowercase wordmark, a fixed black capsule menu that expands into a rounded navigation panel, oversized project titles, spacious portrait introduction, and a dark contact/footer close. The pinned reference explicitly overrides the generic 96px display ceiling and section-index avoidance.

Signature: a charcoal opening screen containing a deck of the user's real project images and one authored typographic identity panel. Cards settle into a stack, drop away sequentially, and the curtain reveals the headline. Implement independently with Web Animations; do not copy the reference's source code, imagery, logo, or factual claims. A Replay intro control makes the direction reviewable. Reduced-motion users skip the sequence.

Truth: Ashish works in IT support, business applications and operations; do not present him as a Webflow designer. Preserve published dates and blank date fields. Use the original supplied portrait, CRM screenshot and career-guide cover; the user explicitly authorized a generated hero portrait based on the original photograph. Never invent client testimonials or work samples to fill the reference's sections.
