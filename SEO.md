# Search deployment & authority checklist

## 1. Deploy the correct build first

A live check of `https://rymthos.dev` showed an older/different site from this workspace: different service copy, prices, sitemap dates and llms.txt content. Search engines can only rank what is deployed. Deploy this repository's current `dist/` output before verifying or submitting URLs.

Expected deployed routes after deployment:

- `/`, `/services`
- `/services/website-development`
- `/services/flutter-app-development`
- `/services/ai-automation`
- `/services/ecommerce-development`
- `/guides/website-cost`, `/guides/flutter-app-cost`
- `/work/100toolcrate`, `/work/salah-companion`
- `/sitemap.xml`, `/llms.txt`, `/.well-known/content-index.json`

Every landing page also has a same-path `.md` representation for agents.

## 2. Google Search Console and Bing Webmaster Tools

Set these in the deployment environment, then rebuild:

```sh
VITE_GOOGLE_SITE_VERIFICATION=your_google_token
VITE_BING_SITE_VERIFICATION=your_bing_token
```

No verification placeholder is emitted when these are empty. In each webmaster dashboard:

1. Verify the domain property.
2. Submit `https://rymthos.dev/sitemap.xml`.
3. Inspect `/` and `/services`, then request indexing.
4. Inspect the new service and guide URLs and request indexing where available.
5. Review Page Indexing, Enhancements and Core Web Vitals after data appears.

Do not use deprecated Google sitemap ping endpoints.

## 3. IndexNow

The repository contains a public IndexNow key file and a script that submits all sitemap URLs. After that key file is reachable on the live domain:

```sh
node scripts/indexnow.mjs --dry-run  # inspect the payload
npm run indexnow                     # submit after deployment
```

A 403 response means the key file is not yet available at the reported `keyLocation`.

## 4. Real backlinks to add from properties you control

These are legitimate links, not paid/link-farm placements. Add them only after the target pages are live.

- **Portfolio-Arena GitHub README**: link the production site and both public case studies. This repository's README already includes those links; push it to make them public.
- **Salah_Companion GitHub README**: add `Website: https://rymthos.dev` and `Flutter case study: https://rymthos.dev/work/salah-companion`.
- **100ToolCrate site footer/about page**: add `Built by Rymthos Dev` linking to `https://rymthos.dev/work/100toolcrate`.
- **Google Play developer settings**: set the developer website to `https://rymthos.dev`; use the Salah Companion case-study URL where a product-specific link is appropriate.
- **GitHub profile README**: feature Rymthos Dev, 100ToolCrate and Salah Companion with descriptive links rather than a bare URL list.
- **LinkedIn, Dev.to, Hashnode, Crunchbase and relevant local business profiles**: use the same studio name, founder, description and canonical domain. Complete profiles fully; a link alone is not an authority strategy.

## 5. Authority-building pitches you can reuse

Keep outreach specific and useful. Do not mass-send this text or buy links.

### For a developer publication

> I published a transparent Flutter app cost guide with actual MVP/add-on prices, provider-fee boundaries and a public offline-first Flutter case study. It may be useful for readers estimating a first mobile release: https://rymthos.dev/guides/flutter-app-cost. The project source is linked for inspection. If you cover practical MVP pricing, I would be glad to provide a technical breakdown or answer questions.

### For a local business/startup community

> We published a website cost breakdown that separates build fees from hosting, domain and optional integrations, with USD and BDT examples: https://rymthos.dev/guides/website-cost. It is intended to help founders compare quotes and avoid hidden provider costs.

### For an open-source/community mention

> Salah Companion is an offline-first Flutter prayer utility with public source under the PolyForm Noncommercial License. Technical notes and repository: https://rymthos.dev/work/salah-companion. Corrections and technical feedback are welcome.

## 6. Measurement, not promises

Record the baseline weekly: indexed URLs, branded vs non-branded queries, clicks, impressions, referring domains and enquiries. New domains need time and independent references; on-page improvements make pages eligible to rank but cannot guarantee positions. Avoid fake reviews, rating schema, keyword-spun location pages and purchased backlink packages.
