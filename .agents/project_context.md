# Rymthos Dev — Project Context

## Overview
- **Name**: Rymthos Dev Portfolio & Systems Studio
- **Domain**: `https://rymthos.dev`
- **Hosting**: Cloudflare Pages (`functions/_middleware.ts` handles edge requests; static output in `dist/`)
- **Backend / Microservices**:
  - Live Supabase Edge Functions (`https://your-project-ref.supabase.co/functions/v1/lead-pipeline`, `web-audit`)
  - InsForge Compute (`backend/compute/server.js`)

## Tech Stack & Versions
- **Runtime / Framework**: React 19 (`19.2.6`), TypeScript 5.9, Vite 7 (`7.3.6`) with `vite-plugin-singlefile`
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite` 4.1.17)
- **Icons & Animation**: Lucide React (`1.33.0`), Framer Motion (`13.1.1`)
- **Edge Functions / Serverless**: Cloudflare Pages Functions (`functions/_middleware.ts`), Supabase Edge Functions (Deno / TypeScript)

## Key Architecture & Conventions
- **Zero Frontend Secrets**: Secrets live strictly in server-side functions / environment variables.
- **Content Negotiation**: Supports "Markdown for Agents" (`text/markdown`) returning markdown files with `x-markdown-tokens` and `Vary: Accept`.
- **API Catalog (RFC 9727)**: Served at `/.well-known/api-catalog` with `Content-Type: application/linkset+json`.

## Verification Commands
- `npm run build`: Typecheck (`tsc`) and Vite singlefile production bundle.
- `npm run typecheck`: Run TypeScript compiler without emitting files.
- `npm run test:markdown`: Verify markdown negotiation edge endpoints.
