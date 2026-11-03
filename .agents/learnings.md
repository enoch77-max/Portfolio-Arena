# Rymthos Dev — Engineering Learnings & Gotchas

## Cloudflare Pages & Content Types
- **Dot-files in static directories**: In static hosts like Cloudflare Pages, files without extensions like `/.well-known/api-catalog` may default to `text/plain` or `application/octet-stream` if not intercepted by Pages Functions / Middleware or configured in `_headers`.
- **Pages Middleware**: `functions/_middleware.ts` runs on all incoming requests at the Cloudflare Edge before static asset resolution. Intercepting `/.well-known/api-catalog` at the middleware level ensures guaranteed 200 responses with exact `Content-Type: application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"`.
- **_headers fallback**: Adding `_headers` in `public/` provides redundant header enforcement for Cloudflare Pages edge network.
- **Single Page App Soft-404**: When an unmapped route is requested without an extension, Vite Singlefile or SPA routing serves `index.html` with status 200 (`text/html`), which causes AI agent scanners like `isitagentready.com` to flag a soft-404. Explicit routing or middleware interception is mandatory.
