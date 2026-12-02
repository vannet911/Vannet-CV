# System Design

## Overview

A fully static, single-page site. There is no server-side logic: HTML, CSS and
JavaScript are served as files, and all behaviour runs in the browser.

```
Browser
  │
  ├── index.html ──┬── css/main.css ──► @import layers
  │                ├── js/modules/i18n.js   (classic script, defines window.CV_I18N)
  │                └── js/main.js           (ES module, boots everything)
  │
  └── 404.html ──── css/main.css (shared tokens + components)
```

## Load order

Order is deliberate and must be preserved:

1. **`js/modules/i18n.js`** — classic `<script>`, runs immediately, populates
   `window.CV_I18N` and applies the stored language to the DOM.
2. **`js/main.js`** — `type="module"`, deferred by default. Boots on
   `DOMContentLoaded`.

i18n is a classic script rather than a module because it mutates the DOM at
parse time (before first paint), avoiding a flash of untranslated content.

## CSS architecture

Layered, with a single entry point (`css/main.css`) that `@import`s in cascade
order:

```
variables.css   design tokens only — no selectors that render
reset.css       normalise + base elements
layout.css      ambient background, cursor, section shells
components.css  nav, buttons, footer, reveal utilities
pages/*.css     one file per section
responsive.css  media queries + Khmer typography + motion prefs  (last)
```

Tokens are the contract: `variables.css` defines every colour, size and easing
used downstream. `responsive.css` is last so its media queries override the base
rules they adjust.

> `@import` is used rather than separate `<link>` tags so the cascade order lives
> in one place. Each import is a sequential request; for a site this size the
> cost is negligible.

## JavaScript architecture

```
main.js                  entry: boots modules in dependency order
config/config.js         contact endpoint, storage keys, event names
utils/helpers.js         $ , $$ , motion flags, grapheme splitter
utils/validators.js      pure validation rules
services/api.js          transport: mailto builder + endpoint POST
modules/*.js             one concern each, self-initialising
pages/home.js            composes home-page modules
pages/contact.js         contact form wiring
```

### Module contracts

- **Pure where possible.** `validators.js` and `helpers.js` have no side effects.
- **Transport is isolated.** `services/api.js` knows about `fetch` and `mailto:`;
  `pages/contact.js` knows about the DOM. Neither knows about the other's concerns.
- **Cross-module communication uses DOM events**, not imports:

| Event | Emitted by | Consumed by |
|---|---|---|
| `cv:themechange` | `modules/theme.js` | (extensible) |
| `cv:langchange` | `modules/i18n.js` | typed headline, counters |

This keeps modules decoupled — adding a listener needs no change to the emitter.

### Public globals

Two are exposed intentionally for debugging and for the classic-script i18n:

- `window.CV_I18N` — read translations: `CV_I18N.get('km')`, `CV_I18N.t('nav.home')`
- `window.CV_setExperienceVariant('accordion' | 'grid')` — switch Experience layout

## Why not separate HTML pages

The nav, scroll-spy and smooth scrolling all assume one document. Splitting into
`pages/about.html` et al. would break section links, reset scroll position on
navigation, and duplicate the header/footer — a regression in both behaviour and
maintainability. The site intentionally remains single-page.
