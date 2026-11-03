# BeyondSEO crawl report

Seed: http://localhost:4173/

Attempted 2 URLs; extracted 2 unique HTML documents; 0 URLs remain queued; 0 fetch/HTTP errors.

This is the discovered, scoped sample. It cannot establish that all site URLs were found. Canonical/robots observations do not prove indexing.

No supported access-denial or challenge signal was observed in this sample. This does not predict larger or later crawls.

Stop reasons: discovered_frontier_exhausted

Fetch elapsed time includes waits/retries and transfer. It is not TTFB or Core Web Vitals.

Coverage: 2 page attempts; 2 usable inspections (0 partial); 0 blocked/failed; 0 pending. See coverage.json for scope and separate request counts.

## Findings

| Severity | Finding | URL | Evidence | Action |
|---|---|---|---|---|
| medium | duplicate_title | http://localhost:4173/ | {"value": "Rymthos Dev — Bespoke Web, Mobile & Cloud Systems Architecture", "urls": ["http://localhost:4173/", "http://localhost:4173/services"]} | Review intent and URL variants before changing content or canonicalization. |
| medium | duplicate_title | http://localhost:4173/services | {"value": "Rymthos Dev — Bespoke Web, Mobile & Cloud Systems Architecture", "urls": ["http://localhost:4173/", "http://localhost:4173/services"]} | Review intent and URL variants before changing content or canonicalization. |
| medium | duplicate_meta_description | http://localhost:4173/ | {"value": "Rymthos Dev is an elite software engineering studio founded by Md. Billal Hossain. We build bespoke web applications, mobile apps (Flutter, React Native, Android Kotlin), and cloud systems engineered to scale and convert.", "urls": ["http://localhost:4173/", "http://localhost:4173/services"]} | Review intent and URL variants before changing content or canonicalization. |
| medium | duplicate_meta_description | http://localhost:4173/services | {"value": "Rymthos Dev is an elite software engineering studio founded by Md. Billal Hossain. We build bespoke web applications, mobile apps (Flutter, React Native, Android Kotlin), and cloud systems engineered to scale and convert.", "urls": ["http://localhost:4173/", "http://localhost:4173/services"]} | Review intent and URL variants before changing content or canonicalization. |
| medium | duplicate_content_sha256 | http://localhost:4173/ | {"value": "a5729e15884384f07bf37d19ce20c06e24ac6ac022b0a406df0bbfb06ff22e40", "urls": ["http://localhost:4173/", "http://localhost:4173/services"]} | Review intent and URL variants before changing content or canonicalization. |
| medium | duplicate_content_sha256 | http://localhost:4173/services | {"value": "a5729e15884384f07bf37d19ce20c06e24ac6ac022b0a406df0bbfb06ff22e40", "urls": ["http://localhost:4173/", "http://localhost:4173/services"]} | Review intent and URL variants before changing content or canonicalization. |
| info | canonical_elsewhere | http://localhost:4173/ | [{"raw": "https://rymthos.dev/", "url": "https://rymthos.dev/"}] | Confirm that consolidation to the target page is intended. |
| info | canonical_elsewhere | http://localhost:4173/services | [{"raw": "https://rymthos.dev/", "url": "https://rymthos.dev/"}] | Confirm that consolidation to the target page is intended. |

## Evidence files

pages.jsonl contains extraction, headers, timestamps and hashes. pages.csv is the page inventory; links.csv records observed edges and check status. robots.json, sitemaps.json, frontier.csv and crawl.sqlite3 preserve scope and recovery evidence.

## Not measured

search rankings, search volume, organic traffic, conversions, complete inbound backlink profile, Google-selected canonical, actual indexing, Core Web Vitals, structured-data semantic validity.
