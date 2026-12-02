# Requirements

## Purpose

A single-page CV and portfolio for SONY Vannet, presenting professional
experience, skills, education and contact details. The site doubles as a
demonstration of front-end craft — the animation and theming are part of the
portfolio itself.

## Functional requirements

| # | Requirement | Status |
|---|---|---|
| F1 | Present a hero introduction with role and lead paragraph | Done |
| F2 | Present About, Skills, Experience, Education and Contact sections | Done |
| F3 | Navigate between sections via the nav bar or bottom pill | Done |
| F4 | Switch between English and Khmer, persisting the choice | Done |
| F5 | Switch between light and dark theme, persisting the choice | Done |
| F6 | Scroll progress indicator and active-section highlighting | Done |
| F7 | Contact form with client-side validation | Done |
| F8 | Contact form delivers via `mailto:` or a configured endpoint | Done |
| F9 | Show a 404 page for unknown routes | Done |
| F10 | Honour `prefers-reduced-motion` | Done |

## Non-functional requirements

| # | Requirement | Approach |
|---|---|---|
| N1 | No framework, no build step | Plain HTML/CSS/JS, ES modules |
| N2 | No runtime dependencies beyond fonts and icons | Google Fonts + Font Awesome via CDN |
| N3 | Responsive from 320px to wide desktop | Fluid sizing with `clamp()`, three breakpoints |
| N4 | Accessible semantics and keyboard operation | Landmarks, `aria-*`, visible focus, real `<details>` |
| N5 | Fast first paint | Static files, no JS blocking, lazy-loaded images |
| N6 | Deployable to Vercel with zero configuration | `vercel.json` headers only |
| N7 | Maintainable structure | CSS split by layer, JS split by concern |

## Content sources

Facts on the site trace to the owner's CV (`SONY Vannet's CV v1.docx`):

- Employment: Bill24 Co., Ltd — Frontier & Customer Loyalty (Jan 2023 – Nov 2026),
  Product Engineering / Payment Unit (Nov 2026 – present)
- Education: RUPP 2020–2024, Master IT, Reanmore, ETEC, Hun Sen Kampong Phnom,
  Prek Touch
- Certificates: C/C++/OOP & Projects, Foundation Year, Grade 12, Grade 9
- Languages: Khmer (native), English (good)

## Out of scope

- Server-side rendering, a CMS, or a database
- User accounts or authentication
- Analytics or tracking
