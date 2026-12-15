# theauraadvisor

Marketing website for **theauraadvisor**, a relationship advisory service guiding couples before and after marriage. The site presents the service's approach, programmes, measured outcomes, journal articles and client reviews, and lets visitors send a note through a contact form.

## Pages

- **Home** (`/`) — hero, before/after marriage pathways, services, outcome charts, process timeline, review carousel, journal preview
- **About** (`/about`) — story, principles, growth meters, advisors
- **Services** (`/services`) — four programmes, pricing formats, FAQ
- **Journal** (`/blog`) — featured essay, filterable/searchable articles with an in-page reader
- **Reviews** (`/reviews`) — rating summary and filterable client reviews
- **Contact** (`/contact`) — contact details (placeholder) and a Name / Email / Note form

## Technology

- Plain HTML, CSS and JavaScript — no framework, no build step
- Neumorphic design system in `css/styles.css` (light gray base, indigo-violet to rose gradient)
- Charts drawn as hand-built SVG in `js/main.js`
- Netlify Forms for contact submissions (form name `contact`)
- Netlify Image CDN for responsive WebP images from `img/`

## Running locally

```bash
netlify dev
```

Or open the folder with any static file server. Images are served through `/.netlify/images`, so they display only under `netlify dev` or on a Netlify deploy.

## Customising

- **Contact details** — edit the placeholder email, phone, address and hours in `contact.html`.
- **Journal articles and reviews** — edit the `POSTS` and `REVIEWS` arrays at the top of `js/main.js`.
- **Colours** — edit the CSS variables at the top of `css/styles.css`.

## SEO and accessibility

- `sitemap.xml` lists the public pages, and `robots.txt` points crawlers to it. The thank-you and not-found pages are excluded from indexing.
- Public pages have page-specific canonical URLs and social sharing metadata. Submit `https://theauraadvisor.com/sitemap.xml` to Google Search Console and Bing Webmaster Tools after deployment.
- The site includes keyboard-visible focus styles and a skip link. Before launch, test the deployed pages with keyboard-only navigation, a screen reader, and an accessibility checker such as axe.

### Recommended next steps

- Verify the domain in Google Search Console and Bing Webmaster Tools, submit the sitemap, and monitor indexing and Core Web Vitals.
- Set up or verify a Google Business Profile if the business is eligible, and keep public business details consistent across listings.
- Continue publishing original journal articles that answer real visitor questions. Include accurate advisor credentials and sources where relevant, and link related articles and services naturally.
- Give priority journal essays their own stable, crawlable URLs with unique titles and descriptions; the current in-page reader does not provide a separate URL for each essay.
- Ask for permission before publishing reviews, and use only genuine, accurately represented testimonials. Do not add review star schema for self-hosted reviews.
- Re-test contrast, keyboard focus, forms and the article reader with assistive technology whenever the site changes.
