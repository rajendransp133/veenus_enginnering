# Veenus Engineering Works website

Next.js 16 (App Router) site for Veenus Engineering Works, Pudukkottai (since 1992; partners Shanthi Subramanium & SP. Sambantham). Specialists in PSC pole casting, building construction, interior design and civil works. In English (`/en`) and Tamil (`/ta`).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /en (or /ta for Tamil browsers)
npm run build && npm start
npm run lint
```

## Before launch: what is still to confirm

| What | Where |
| --- | --- |
| Working hours (not in the supplied details) | `src/config/site.ts` |
| Every spec figure (typical values, confirm against your test certificates) | `src/data/products.ts` |
| English and Tamil wording (have the Tamil reviewed by a native speaker) | `src/i18n/en.ts`, `src/i18n/ta.ts` |
| Photographs: add a fencing-post photo and a photo of the place (About page); both slots are empty | `public/images/` (WebP), then `src/app/[lang]/products/[slug]/page.tsx`, `src/app/[lang]/about/page.tsx` |

Photographs are yard photos of the firm and of its sister company, Gemini Engineering Works (geminiengineeringworks.in), converted to WebP and pre-cropped to the frame each one fills (4:5 page heroes, 3:4 photo band, 1200x630 `og.jpg`). The favicon (`public/favicon.ico`) and `images/logo.webp` are drawn from the "V" mark.

Company details (name, partners, year started, products, phones, email, the casting yard at Kayampatti, the head office in Pudukkottai, the Trichy branch, GSTIN, map pin) come from the firm's letterhead and the Website Details sheet in `data/` (kept locally, not committed), and live in `src/config/site.ts`. The colour palette is taken from the two reds of the "V" logo (`#eb1d34`, `#b11e26`) with letterhead charcoal; tokens are in `src/app/globals.css`.

## Quote form email

Enquiries are emailed to `QUOTE_TO_EMAIL` (or the email in `src/config/site.ts` if that is empty). Copy `.env.example` to `.env.local`.

- **Default, no signup:** leave `RESEND_API_KEY` empty and enquiries go through [FormSubmit](https://formsubmit.co). The first enquiry to a new address sends a one-time **activation email** to it. Click the link, and from then on enquiries arrive. Visitor details pass through FormSubmit's service.
- **Resend:** set `RESEND_API_KEY` (and `QUOTE_FROM_EMAIL` on a verified domain) to send through Resend instead.

If sending fails, the form asks the visitor to call and offers a button that opens WhatsApp with their enquiry pre-filled.

## Structure

- `src/app/[lang]/` holds the pages (home, about, products, product detail, contact), all statically generated for both languages.
- `src/proxy.ts` sends un-prefixed URLs to `/en` or `/ta`, based on the browser language.
- `src/app/actions/quote.ts` is the quote-form server action (zod validation, honeypot, then Resend or the FormSubmit fallback).
- `src/components/` holds the UI. `PoleSizer` is the interactive pole-size picker; `ProductDrawing` draws each product until real photos exist.
- `src/config/site.ts` holds company details, `src/data/products.ts` the product catalogue and specs, and `src/i18n/` the English and Tamil copy.
- `src/lib/seo.tsx` holds the JSON-LD and hreflang helpers. `src/app/sitemap.ts` and `robots.ts` build the sitemap and robots file.

## SEO

Already built in:

- Every page sets a canonical URL and `hreflang` alternates for `en`, `ta` and `x-default` (→ `/en`).
- `/sitemap.xml` lists every page in both languages with their language alternates. `/robots.txt` allows all crawlers and points to the sitemap.
- JSON-LD: Organization + LocalBusiness (phones, addresses, area served), Product on each product page, and BreadcrumbList on inner pages.
- Titles target local searches ("PSC & RCC electric pole manufacturer in Pudukkottai", in English and Tamil); the per-page SEO titles live under `meta` in `src/i18n/en.ts` and `ta.ts`.
- JSON-LD also carries the services offered, the area served (Tamil Nadu, Pudukkottai, Trichy) and the casting yard and Trichy branch as departments, plus a WebSite entry.
- Social previews (WhatsApp, Facebook, LinkedIn) use `public/images/og.jpg` (1200x630).
- `public/llms.txt` gives AI assistants a plain summary of the firm and its products.

All absolute URLs (sitemap, robots, canonical, JSON-LD) come from `site.url` in `src/config/site.ts`, set to `https://veenusengineering.co.in`.

### Auditing with Claude Code

The `claude-seo` plugin is installed. Start the site (`npm run dev`, or use the live URL) and run, for example:

```text
/seo audit http://localhost:3000/en
/seo hreflang http://localhost:3000/en
/seo schema http://localhost:3000/en/products
```

The plugin's scripts need Python with `requests`, `beautifulsoup4` and Playwright (Chromium). On this machine, use the miniconda `python`; `python3` points to an install without these packages. PageSpeed and Core Web Vitals checks only give meaningful results against the deployed site, not localhost.

## Deploy (Vercel + GoDaddy, veenusengineering.co.in)

1. **Push** this repo to GitHub.
2. **Vercel:** Add New → Project → import the repo. Framework is detected as Next.js; keep the defaults. Optionally add the env vars from `.env.example`. Deploy.
3. **Vercel → Project → Settings → Domains:** add `veenusengineering.co.in` and `www.veenusengineering.co.in`. Make the apex (no www) the primary, and set `www` to redirect to it (308). Vercel shows the exact DNS values to use; normally they are the ones below.
4. **GoDaddy → My Products → the domain → DNS → Manage DNS:**

   | Type | Name | Value | TTL |
   | --- | --- | --- | --- |
   | A | `@` | `76.76.21.21` | 1 hour |
   | CNAME | `www` | `cname.vercel-dns.com` | 1 hour |

   Delete GoDaddy's default `A @` "Parked" record and any existing `www` CNAME first, and turn off GoDaddy domain forwarding if it is on. Leave the MX and other records alone. HTTPS certificates are issued by Vercel automatically once DNS resolves (minutes to a few hours).
5. **Check:** `https://veenusengineering.co.in` opens the site, `http://` and `www.` redirect to it, and `/sitemap.xml` and `/robots.txt` load.

### After launch: get found

1. **Google Search Console** (search.google.com/search-console): add a **Domain** property for `veenusengineering.co.in`, copy the TXT record it gives and add it in GoDaddy DNS (Type TXT, Name `@`). Once verified, Sitemaps → submit `sitemap.xml`, then URL Inspection → Request indexing for `/en` and `/ta`.
2. **Bing Webmaster Tools** (bing.com/webmasters): "Import from Google Search Console". This also feeds Copilot and DuckDuckGo.
3. **Google Business Profile** (business.google.com): the biggest lever for "pole manufacturer near me" and Maps searches. Claim or create the profile for the Kayampatti casting yard (category *Concrete product supplier*, add *Building contractor*), add the head office and Trichy branch as separate profiles only if staff are there, set the website to `https://veenusengineering.co.in/en`, upload yard photos, and ask regular customers for reviews. Use the same name, address and phone exactly as on the site.
4. **Listings:** IndiaMART, TradeIndia and Justdial are where contractors and panchayats search for poles. List the products there with the same name, address and phone and a link to the site.
5. Run `/seo audit https://veenusengineering.co.in/en` once live for PageSpeed and Core Web Vitals.

**Note on the Vercel free plan:** Vercel's Hobby plan terms are for personal, non-commercial use, and a company site counts as commercial. It works technically, but to stay within the terms either move to Vercel Pro, or host on a free tier that allows commercial use (Netlify or Cloudflare; the same GoDaddy DNS steps apply with their values).

**Quote form email:** with no env vars, enquiries go via FormSubmit to the email in `site.ts`. The first real enquiry after launch triggers the FormSubmit activation email, so send a test enquiry and click the link. To send from your own domain with Resend, add the domain in Resend, copy its DNS records (TXT/MX) into GoDaddy, and set `RESEND_API_KEY` and `QUOTE_FROM_EMAIL=quotes@veenusengineering.co.in` in Vercel.
