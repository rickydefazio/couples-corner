# Couples Corner

Couples Corner is a free date night planner with 30 illustrated activities. Each activity, called a **moment**, includes step-by-step instructions and conversation prompts. Couples can record the moments they’ve tried and see how long they’ve been together.

[Try the live demo](https://couples-corner.com) · [How it works](#how-it-works) · [Run the tests](#tests-and-checks)

## Try Skill Swap Night

Open **Featured** to see this month’s instructions and discussion prompts without signing in. To capture a moment or explore the full collection, create one account for the couple and enter both first names and a relationship start date.

1. **Find an idea.** Open **Browse** and choose **Free** and **Indoor** to find **Skill Swap Night**. On a phone, tap **Filter Moments** first. You can also filter by duration and time of day.
2. **Trade skills.** Set aside one to two hours. Take up to 30 minutes each to teach a skill, like sketching a portrait or playing a guitar chord. Show each other what you learned, then open **Discussion Prompts** to talk about what surprised you.
3. **See your progress.** Select **Capture Moment** to record the activity and return to the dashboard. It shows your running total, time together, and days until your next anniversary.

## How it works

The app uses the Next.js App Router, React, and TypeScript. Clerk handles authentication and Supabase stores profiles and activity history in PostgreSQL. Tailwind CSS handles responsive layouts and Motion animates transitions.

### Sign-in and onboarding

The [proxy](proxy.ts) initializes Clerk for each request. The [public layout](app/(public)/layout.tsx), protected pages and profile reads [check onboarding](lib/auth.ts) on the server. If the session lacks a true `metadata.onboardingComplete` claim, the server checks the signed-in account’s public metadata directly. This lets a newly completed account open the dashboard while its session token still has the old value.

The [onboarding Server Action](app/_actions/completeOnboarding.ts) checks the user’s identity and uses Zod to require nonempty fields and normalize name capitalization. It creates or verifies the existing `couples` row for that Clerk user ID, then sets `onboardingComplete` in Clerk’s public metadata. The [form](components/onboarding/OnboardingForm.tsx) refreshes the session and makes a fresh request for the dashboard.

### From Supabase to the dashboard

The authenticated layout calls [getCouple](app/_actions/getCouple.ts) on the server. It queries Supabase by Clerk user ID and uses a [Zod schema](lib/models/couple.ts) to validate the row before converting database column names to camelCase. A [React context](contexts/CoupleContext.tsx) shares the result across the signed-in pages.

The [server](lib/supabase/server.ts) and [browser](lib/supabase/useSupabaseClient.ts) clients both use a Supabase publishable key and a Clerk session token. The [row-level security policies](lib/supabase/migrations/20261212000100_couples_and_history.sql) match the token’s `sub` claim to the profile’s `clerk_id` and check profile ownership for each history row.

When a couple [captures a moment](components/moment/CompletionSection.tsx), one [PostgreSQL function](lib/supabase/migrations/20261212000300_capture_moment.sql) updates the activity count and dashboard total in the same transaction. It locks the couple’s profile so simultaneous captures count separately. Repeating a favorite activity increments the existing history row. If either write fails, both roll back.

### One monthly pick, local anniversaries

The [monthly rotation](utils/getCurrentFeaturedMoment.ts) uses `America/New_York` so everyone sees the same pick. At midnight UTC on February 1, for example, it’s still January in New York. The app uses the New York month count modulo the [collection](lib/data/coreCollection.ts) size to select an activity without a scheduled job.

For anniversaries, [date parsing](utils/parseLocalDate.ts) treats the start date as a local calendar day so it won’t shift to the previous day west of UTC. The [dashboard timer](hooks/useTimeTracking.ts) updates at minute boundaries and recalculates when the tab becomes visible again.

## Tests and checks

The tests run without service credentials or Docker. From the repository root, use Node.js 26.15.0 and pnpm 12.18.0 to reproduce these checks.

```sh
pnpm install --frozen-lockfile
pnpm test run          # Run the full Vitest suite once
pnpm lint              # Run ESLint
pnpm format:check      # Check formatting with Prettier
pnpm exec tsc --noEmit # Check TypeScript
```

Use `pnpm test` for watch mode during development.

The [date tests](__tests__/utils.test.ts) cover midnight UTC, New York standard and daylight time, month and year boundaries, and February 29 anniversaries. [Timer tests](__tests__/hooks/useTimeTracking.test.ts) simulate midnight and returning to a background tab. [Page access tests](__tests__/pageAccess.test.ts) exercise protected routes independently of the proxy.

The [database tests](__tests__/database.test.ts) apply the migrations to a fresh in-memory PostgreSQL database using [PGlite](https://pglite.dev/docs/). They simulate the API roles and Clerk claims for two users and a signed-out visitor. They exercise real database permissions, policies, and constraints. They do not verify live token validation or a hosted project’s configuration.

## Development environment

Running the full Next.js app locally requires a Clerk application for authentication and a Supabase project for data storage. The automated tests run without either service.

You can explore Couples Corner in the [live demo](https://couples-corner.com).

## Deployment

Vercel builds pull request previews and deploys the production site from `main`. GitHub shows the deployment status on each pull request. The project’s [build script](package.json) runs `next build`, which includes TypeScript checking.

## License

© 2025–2026 Ricky DeFazio. All rights reserved. You’re welcome to review the source on GitHub as part of my portfolio. See the [license](LICENSE) for terms on reuse.
