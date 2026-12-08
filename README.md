# XRX Technologies website

React + Vite marketing site for [XRX Technologies](https://www.xrxtechnologies.co.ke).

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Form endpoint

Contact and support forms POST JSON to `VITE_FORM_ENDPOINT`.

Recommended: create a free [Formspree](https://formspree.io) form and set:

```env
VITE_FORM_ENDPOINT=https://formspree.io/f/your_form_id
```

Until this is set, the UI shows a clear message and users can still use email or WhatsApp.

## Scripts

| Command | Purpose |
| --------- | --------- |
| `npm run dev` | Local development |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |

## Notes

- Product catalogue, testimonials and partner claims still contain **placeholders** until XRX supplies final content.
- Social profile URLs are generic placeholders until confirmed.
- Per-page titles/meta are updated client-side via `Seo`. For stronger SEO, add prerender or SSG later.
- Brand colours: orange `#F47B20`, red `#D92231`, cool gray-blue surfaces.
