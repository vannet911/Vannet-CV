# Deployment

## Vercel (primary)

The repo deploys from `main` with no build step.

### Project settings

| Setting | Value |
|---|---|
| Framework preset | Other |
| Build command | *(empty)* |
| Output directory | *(empty — repository root)* |
| Install command | *(empty)* |
| Node version | Not required |

### vercel.json

Provides three things only:

1. **Cache headers** — `/assets/*` immutable for a year (content never changes
   at a given path), `/css/*` and `/js/*` revalidated weekly, `index.html` always
   revalidated so deploys are picked up immediately.
2. **Security headers** — `nosniff`, `SAMEORIGIN` framing, strict referrer.
3. **`cleanUrls`** — `/index.html` is served at `/`.

No rewrites are defined: there is a single page, and Vercel serves `404.html`
automatically for unknown paths.

### Deploying

```bash
git push origin main
```

Vercel builds and promotes automatically. No environment variables or secrets
are required — `js/config/config.js` is committed with an empty endpoint by
design (see below).

## Contact form and secrets

The form works with **no configuration**: it opens the visitor's mail app with
the message prefilled. To deliver server-side, set an endpoint in
`js/config/config.js`:

```js
export const CONTACT = {
  endpoint: 'https://formspree.io/f/xxxxxxx',
  accessKey: '',          // Web3Forms only
  ownerEmail: 'vannet.sony@gmail.com',
};
```

**This value is not a secret.** Formspree and Web3Forms endpoints/keys are
designed to be embedded in client-side code — they only permit submissions to
the form owner. Do not put SMTP credentials or private API keys here; there is
no server to hold them.

## Cache busting

`index.html` references assets with a version query (`?v=20261202g`). Bump it
when custom CSS or JS changes and you need to force clients to refetch:

```
css/main.css?v=YYYYMMDDx
js/main.js?v=YYYYMMDDx
```

## Rollback

```bash
git revert <commit>
git push origin main
```

Vercel redeploys the previous tree automatically.
