# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers for cybersecurity roles: GRC, information-systems audit, infrastructure security, SOC. The audience is international organisations (UN agencies, aviation bodies) and private firms (audit and consulting). *Inferred from the copy: the user has not confirmed which audience comes first.* They usually arrive from a CV, LinkedIn or an email, often on mobile, and spend a minute or two deciding whether to get in touch.

## Product Purpose

A personal bilingual (FR/EN) portfolio for Faal Saiba. It succeeds when a recruiter understands the profile's seniority and specialisation within seconds, believes it from the career record, and then gets in touch (email/phone) or downloads the CV.

## Positioning

Headline confirmed by the user, used verbatim:
"Cybersecurity & GRC | ISO 27001, Business Continuity & IAM | IS Audit & AI Governance (Executive Master, Paris Dauphine-PSL) | 10+ yrs ICT at AFCAC, ICAO, UNHCR"

The edge is a rare combination: 10+ years of hands-on ICT in UN and aviation organisations (field operations in Chad, regional coverage across West and Central Africa) plus formal GRC and audit training (Dauphine-PSL).

## Operating Context

Single-page Next.js 16 app (App Router, Tailwind v4). Language toggle stored in localStorage. CV PDF at `/cv-faal-saiba.pdf`. Contact via mailto/tel only, with no form and no backend.

## Capabilities and Constraints

- Bilingual: every visible string lives in `lib/translations/{fr,en}.ts`.
- French copy uses feminine agreement ("Professionnelle", "Ouverte"). Keep as written unless the user changes it.
- Real-world acronyms: CAFAC (FR) / AFCAC (EN), OACI (FR) / ICAO (EN).

## Evidence on Hand

- Portrait photo: `public/Photo.jpg` (400×400, pre-cut circle on a mustard disc, white corners).
- CV PDF, career timeline (CAFAC/AFCAC, ICAO, CCDOC, UNHCR), 4 projects, 8 certifications/degrees, contact details.
- Missing: testimonials, LinkedIn URL, project links or screenshots, ISO 27001 certificate details. Do not invent any of these.

## Product Principles

1. Seniority first: the first viewport has to state 10+ years and the institutions by name.
2. Proof over adjectives: organisations, dates, frameworks and numbers carry the case.
3. One clear action: contact or download the CV, always within reach.
4. Both languages are equal: no layout may break on the longer FR strings.

## Accessibility & Inclusion

WCAG AA contrast for body text, keyboard focus visible, reduced-motion respected.
