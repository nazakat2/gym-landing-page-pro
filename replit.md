# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains a Core X gym management SaaS landing page and an API server.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Core X Landing Page (`artifacts/core-x`)
- **Type**: React + Vite (frontend-only)
- **Preview path**: `/`
- **Description**: Full SaaS landing page for Core X gym management software
- **Tech**: React, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Lucide React, react-icons, wouter

**Pages:**
- `/` — Full landing page (Navbar, Hero, Features, Why Choose, Product Showcase, Pricing, Free Trial, Onboarding Steps, Testimonials, FAQ, Final CTA, Footer)
- `/signup` — Account creation form
- `/login` — Login form
- `/pricing` — Standalone pricing page
- `/free-trial` — Free trial signup page
- `/demo` — Book a demo form
- `/success` — Payment success page
- `/cancel` — Payment cancelled page

**Components:** `artifacts/core-x/src/components/`
- Navbar, HeroSection, FeaturesSection, WhyChooseSection, ProductShowcase, PricingSection, FreeTrialSection, OnboardingSteps, TestimonialsSection, FAQSection, FinalCTA, Footer

**Color Theme:** Navy/blue SaaS palette — deep slate-900 dark backgrounds, electric blue-600 accents, white light sections

### API Server (`artifacts/api-server`)
- **Type**: Express 5 API
- **Preview path**: `/api`
- **Description**: Shared backend API server (currently only health check)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
