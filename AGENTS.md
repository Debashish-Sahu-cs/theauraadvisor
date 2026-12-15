# AGENTS.md

## Architecture
Static site, no build step (`netlify.toml` publishes the repo root). The user asked for plain HTML, CSS and JavaScript — do not introduce a framework or bundler.

- `*.html` — one file per page (index, about, services, blog, reviews, contact, thank-you, 404). Pretty URLs serve `/about` from `about.html`.
- `css/styles.css` — the entire design system. Neumorphic tokens (`--raise`, `--inset`, etc.) and the brand gradient (`--grad`) are CSS variables at the top.
- `js/main.js` — single IIFE: journal + review content (`POSTS`, `REVIEWS`), renderers, article reader `<dialog>`, filters, carousel, SVG charts, scroll reveals, and the AJAX contact form.
- `img/` — AI-generated PNG photography. Always reference via the Image CDN: `/.netlify/images?url=/img/<file>&w=<width>&fm=webp`.

## Conventions
- The header (including the inline SVG icon sprite and `#auraGrad` gradient) and the footer are duplicated verbatim in every page. When changing nav, icons or footer, update all page files. The active nav item uses `aria-current="page"`.
- Icons are line icons from the sprite: `<svg class="i"><use href="#i-name" /></svg>`. Keep the professional tone — no emojis, minimal icons.
- Containers marked with `data-posts`, `data-reviews`, `data-feature`, `data-stars` are filled by `main.js`. Charts mount on `#lineChart` / `#barChart`; rings use `data-ring`, meters use `data-meter`, counters use `data-count`.
- Elements with `.reveal` animate in on scroll.

## Forms
The contact form (`name="contact"`, fields `name`, `email`, `note`, honeypot `bot-field`) is a static Netlify Form in `contact.html`. `main.js` posts it URL-encoded to `/`; without JS it falls back to a normal POST redirecting to `/thank-you`. If fields change, keep the HTML form in sync since Netlify registers it at deploy time.

## Content
Contact details on the contact page are placeholders the owner plans to replace.
