# SONY Vannet — CV / Portfolio

A single-page bilingual (English / Khmer) CV and portfolio site, built with plain
HTML, CSS and JavaScript. No frameworks, no build step, no runtime dependencies.

**Live:** deployed to Vercel from the `main` branch

---

## Overview

The site presents professional experience, skills, education and contact details
for SONY Vannet — Product Engineering at Bill24 Co., Ltd (Payment Unit).

Key features:

- **Bilingual** — full English / Khmer translation with a persistent language switch
- **Light / dark theme** — respects the OS preference, choice persisted
- **Scroll-driven animation** — staged reveals, count-up stats, scroll progress
- **Animated plexus-free background** — static CSS grid + vignette, no canvas
- **Responsive** — desktop nav bar, floating bottom pill on phones
- **Accessible** — semantic landmarks, keyboard focus states, `prefers-reduced-motion`
- **Contact form** — client-side validation, `mailto:` fallback, optional endpoint

---

## Technology stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, `clamp()`, `color-mix()`) |
| Behaviour | JavaScript ES6+ (ES modules) |
| Icons | Font Awesome 6 (CDN), inline SVG flags |
| Fonts | Google Fonts — Kantumruy Pro, Space Grotesk |
| Version control | Git / GitHub |
| Hosting | Vercel (static) |

No package manager, bundler, or framework is used. The site is served as static
files exactly as committed.

---

## Folder structure

```text
Mr. Vannet's CV/
├── assets/
│   ├── icons/            # Tech-stack logos, social icons, favicon
│   └── images/
│       ├── *.jpg|png     # Portfolio photos and illustrations (in use)
│       └── originals/    # Uncompressed source images, kept for reference
│
├── css/
│   ├── main.css          # Entry point — imports every layer in cascade order
│   ├── variables.css     # Design tokens (colour, type, spacing, motion)
│   ├── reset.css         # Reset & base element styles
│   ├── layout.css        # Background, cursor, section shells
│   ├── components.css    # Nav, buttons, footer, reveal utilities
│   ├── responsive.css    # Breakpoints, Khmer typography, motion prefs
│   └── pages/
│       ├── home.css
│       ├── about.css
│       ├── skills.css
│       ├── experience.css
│       ├── education.css
│       └── contact.css
│
├── js/
│   ├── main.js           # Entry point — boots every module
│   ├── config/
│   │   └── config.js     # Contact endpoint, storage keys, event names
│   ├── services/
│   │   └── api.js        # Contact delivery (mailto / endpoint POST)
│   ├── utils/
│   │   ├── helpers.js    # $ , $$ , motion flags, grapheme splitter
│   │   └── validators.js # Contact-form validation rules
│   ├── modules/
│   │   ├── i18n.js       # Bilingual dictionary + language switch
│   │   ├── theme.js      # Light / dark theme
│   │   ├── reveals.js    # Scroll reveals
│   │   ├── navigation.js # Progress bar, sticky nav, active link, to-top
│   │   ├── counters.js   # Animated stat counters
│   │   ├── typed-headline.js
│   │   ├── motion.js     # Tilt, custom cursor, hero parallax
│   │   └── experience.js # Duty counts + grid/accordion variants
│   └── pages/
│       ├── home.js       # Home-page composition
│       └── contact.js    # Contact form wiring
│
├── docs/                 # Project documentation
├── index.html            # The single page
├── .gitignore
├── README.md
└── vercel.json
```

> **Note on `pages/`:** this is a **single-page site**. All sections are anchors
> within `index.html` (`#home`, `#about`, `#skill`, `#experience`, `#educations`,
> `#contact`). Splitting them into separate `.html` files would break the nav,
> the scroll-spy and the smooth-scroll behaviour, so `pages/` here contains the
> CSS and JS **per-section**, not separate documents.

---

## Development

No build step. Serve the folder over HTTP — ES modules and `@import` will not
load from `file://`.

```bash
# from the project root
python3 -m http.server 8000
# then open http://localhost:8000
```

Any static server works (`npx serve`, `php -S`, VS Code Live Server).

### Editing content

| What | Where |
|---|---|
| Page copy | `index.html` (markup) + `js/modules/i18n.js` (translations) |
| Design tokens | `css/variables.css` |
| Contact endpoint | `js/config/config.js` |
| Section styles | `css/pages/*.css` |

Text is marked with `data-i18n="key"`; the matching strings live in the `en` and
`km` dictionaries in `js/modules/i18n.js`. **Add a key to both** or the Khmer
page will fall back to English.

### Contact form delivery

Out of the box the form opens the visitor's mail app (`mailto:`). To deliver
messages directly, set an endpoint in `js/config/config.js`:

```js
export const CONTACT = {
  endpoint: 'https://formspree.io/f/xxxxxxx', // or Web3Forms URL
  accessKey: '',                              // Web3Forms only
  ownerEmail: 'vannet.sony@gmail.com',
};
```

---

## Installation

```bash
git clone https://github.com/vannet911/Vannet-CV.git
cd Vannet-CV
```

That's it — there is nothing to install.

---

## Deployment

### Vercel

The repository is connected to Vercel and deploys from `main`. Because this is a
static site with no build step:

- **Framework preset:** Other
- **Build command:** *(none)*
- **Output directory:** *(repository root)*

`vercel.json` adds long-lived caching for `/assets` and `/css`/`/js` while
keeping `index.html` always revalidated, plus a 404 rewrite. No environment
variables or secrets are required.

### Manual

Upload the repository contents to any static host. Keep the folder layout
intact so the relative paths in `index.html` resolve.

---

## Browser support

Current Chrome, Edge, Firefox and Safari. The site relies on ES modules,
CSS custom properties, `color-mix()` and `clamp()`. Older browsers will render
the content but lose some theming and effects.

`prefers-reduced-motion` is fully honoured — all animation is disabled and
content is shown immediately.

---

## License

Personal project — all rights reserved.
