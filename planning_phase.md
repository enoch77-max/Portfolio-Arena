# Rymthos Dev — Code Structure & Formatter Architecture Plan

## Status

- **Build Gate**: [UNLOCKED — COMPLETE]
- **Selected Plan**: Option A (Clean Layered Architecture & Prettier Suite)
- **Active Phase**: Verified & Ready
- **Date**: 2026-10-15

---

## Decision Checklist

- [x] **Project Analysis & Stack Audit**: React 19, Vite 7 Singlefile, Tailwind CSS v4, TypeScript 5.9, Cloudflare Pages Edge Functions.
- [x] **Baseline Health Check**: `npm run typecheck` passes (0 errors), `npm test` passes (11/11 tests pass).
- [x] **Topic 1: Component & Architecture Hierarchy Selection**: Option A approved. Clean layered structure:
  - `src/components/layout/` (`Navbar.tsx`, `Footer.tsx`)
  - `src/components/sections/` (All page sections: `Hero`, `Services`, `Projects`, `Pricing`, `Process`, `WhyUs`, `AuditBand`, `Contact`, `Assurance`, `Care`, `SmallBusiness`, `FeatureStore`, `Outcomes`, `Payments`)
  - `src/components/views/` (`ServicesPage.tsx`)
  - `src/components/modals/` (`Calculator.tsx`, `Legal.tsx`)
  - `src/components/ui/` (`BrandIcon.tsx`, `PaymentLogo.tsx`, `Counter.tsx`, `Marquee.tsx`, `CallToAction.tsx`)
  - `src/hooks/` (`useCurrency.ts`, `useRoute.ts`)
  - `src/types/` (`index.ts`, `navigation.ts`, `services.ts`)
- [x] **Topic 2: Formatter & Code Hygiene Tooling Selection**: Prettier + `prettier-plugin-tailwindcss` to guarantee consistent styling class ordering and automated formatting.
- [x] **Topic 3: Execution Phasing & Verification Gate**:
  - [x] Phase 1: Formatter & plugin setup (`prettier-plugin-tailwindcss`) + initial format.
  - [x] Phase 2: Restructure directory tree, extract hooks & types, update all import paths across codebase.
  - [x] Phase 3: Comprehensive verification (`typecheck`, `test`, `build`, `format:check`).
