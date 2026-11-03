# BeyondSEO crawl report

Seed: https://rymthos.dev/

Attempted 9 URLs; extracted 3 unique HTML documents; 0 URLs remain queued; 0 fetch/HTTP errors.

This is the discovered, scoped sample. It cannot establish that all site URLs were found. Canonical/robots observations do not prove indexing.

No supported access-denial or challenge signal was observed in this sample. This does not predict larger or later crawls.

Stop reasons: discovered_frontier_exhausted

Fetch elapsed time includes waits/retries and transfer. It is not TTFB or Core Web Vitals.

Coverage: 9 page attempts; 4 usable inspections (0 partial); 0 blocked/failed; 0 pending. See coverage.json for scope and separate request counts.

## Findings

| Severity | Finding | URL | Evidence | Action |
|---|---|---|---|---|
| medium | sitemap_url_conflict | https://rymthos.dev/services | {"sitemap": "https://rymthos.dev/sitemap.xml", "status": 200, "redirects": [{"url": "https://rymthos.dev/services", "status": 307, "location": "/services/", "target": "https://rymthos.dev/services/"}], "noindex": false, "canonical_elsewhere": true} | Compare the captured response with the intended sitemap URL; retain only intended canonical indexable pages and verify in a fresh crawl. |
| medium | orphan_candidate | https://rymthos.dev/docs/api | Listed in sitemap; no inbound anchor found in this crawl. | Verify against the remaining site, rendered links and other URL inventories before calling this a confirmed orphan. |
| low | missing_description | https://rymthos.dev/docs/api | No nonempty meta description. | Add a useful page-specific summary where appropriate. |
| low | canonical_not_declared | https://rymthos.dev/docs/api | No HTML canonical link. | Review URL variants; add a canonical when useful. HTTP Link canonicals are not parsed. |
| info | canonical_elsewhere | https://rymthos.dev/services | [{"raw": "https://rymthos.dev/services", "url": "https://rymthos.dev/services"}] | Confirm that consolidation to the target page is intended. |
| info | canonical_elsewhere | https://rymthos.dev/services/ | [{"raw": "https://rymthos.dev/services", "url": "https://rymthos.dev/services"}] | Confirm that consolidation to the target page is intended. |

## Evidence files

pages.jsonl contains extraction, headers, timestamps and hashes. pages.csv is the page inventory; links.csv records observed edges and check status. robots.json, sitemaps.json, frontier.csv and crawl.sqlite3 preserve scope and recovery evidence.

## Not measured

search rankings, search volume, organic traffic, conversions, complete inbound backlink profile, Google-selected canonical, actual indexing, Core Web Vitals, structured-data semantic validity.
