# BeyondSEO crawl report

Seed: https://rymthos.dev/

Attempted 1 URLs; extracted 1 unique HTML documents; 0 URLs remain queued; 0 fetch/HTTP errors.

This is the discovered, scoped sample. It cannot establish that all site URLs were found. Canonical/robots observations do not prove indexing.

No supported access-denial or challenge signal was observed in this sample. This does not predict larger or later crawls.

Stop reasons: discovered_frontier_exhausted

Fetch elapsed time includes waits/retries and transfer. It is not TTFB or Core Web Vitals.

Coverage: 1 page attempts; 1 usable inspections (1 partial); 0 blocked/failed; 0 pending. See coverage.json for scope and separate request counts.

## Findings

| Severity | Finding | URL | Evidence | Action |
|---|---|---|---|---|
| medium | capture_incomplete | https://rymthos.dev/ | Possible JavaScript shell; rendered content has not been established. | Inspect access and browser evidence, then recapture this URL before assessing missing content. |
| medium | possible_js_shell | https://rymthos.dev/ | 0 extracted words and 2 scripts. | Compare raw HTML with locally rendered HTML before diagnosing a rendering issue. |

## Evidence files

pages.jsonl contains extraction, headers, timestamps and hashes. pages.csv is the page inventory; links.csv records observed edges and check status. robots.json, sitemaps.json, frontier.csv and crawl.sqlite3 preserve scope and recovery evidence.

## Not measured

search rankings, search volume, organic traffic, conversions, complete inbound backlink profile, Google-selected canonical, actual indexing, Core Web Vitals, structured-data semantic validity.
