# Couples Corner

Couples Corner helps couples plan date nights and track their time together. Each activity, called a **moment**, comes with an illustration, step-by-step instructions, and conversation prompts.

<!-- Add the approved live demo link here. -->

## Demo walkthrough

You can preview the **Monthly Moment** on the home page without signing in. To explore the full collection and dashboard, sign up and enter both first names and a relationship start date.

<!-- Add desktop and mobile screenshots of the home page, dashboard, and a moment using fictional data. -->

1. **Find a date.** Open **Browse** to filter 30 ideas by budget, duration, location, and time of day. For an evening at home, choose **Free** and **Indoor**.
2. **Try Skill Swap Night.** Take turns teaching each other a skill in 30 minutes or less. Afterward, use the prompts to talk about what surprised you and what you’d like to learn together.
3. **See your progress.** Select **Capture Moment** to record the activity. You’ll return to the dashboard, where you can see your running total, time together, and days until your next anniversary.

## How it works

The app uses the Next.js App Router, React, and TypeScript. Tailwind CSS handles responsive layouts and Motion animates transitions.

### Sign-in and onboarding

Clerk handles sign-in. The [proxy](proxy.ts) sends signed-in users who haven’t finished onboarding to the form. Protected pages [check the session](lib/auth.ts) and its `metadata.onboardingComplete` claim directly, so access checks still run if the redirect is skipped.

The [onboarding Server Action](app/_actions/completeOnboarding.ts) checks the user’s identity and uses Zod to require nonempty fields and normalize name capitalization. It inserts a `couples` row with the Clerk user ID, then sets `onboardingComplete` in Clerk’s public metadata. The [form](components/onboarding/OnboardingForm.tsx) reloads the user before opening the dashboard.

### From Supabase to the dashboard

The authenticated layout calls [getCouple](app/_actions/getCouple.ts) on the server. It queries Supabase by Clerk user ID and uses a [Zod schema](lib/models/couple.ts) to validate the row before converting database column names to camelCase. A [React context](contexts/CoupleContext.tsx) shares the result across the signed-in pages.

The [server](lib/supabase/server.ts) and [browser](lib/supabase/useSupabaseClient.ts) clients both use a Supabase publishable key and a Clerk session token. The browser [records completions](components/moment/CompletionSection.tsx) by updating the count for that activity in `moment_history`, then updating the couple’s total in a separate write. Database policies must restrict access to each user’s own records.

### One monthly pick, local anniversaries

The [monthly rotation](utils/getCurrentFeaturedMoment.ts) uses `America/New_York` so everyone sees the same pick. At midnight UTC on February 1, for example, it’s still January in New York. The app uses the New York month count modulo the [collection](lib/data/coreCollection.ts) size to select an activity without a scheduled job.

For anniversaries, [date parsing](utils/parseLocalDate.ts) treats the start date as a local calendar day so it won’t shift to the previous day west of UTC. The [dashboard timer](hooks/useTimeTracking.ts) updates at minute boundaries and recalculates when the tab becomes visible again.

## Tests and checks

With Node.js 26 or newer and pnpm 10.26 or newer, run `pnpm install --frozen-lockfile`. The tests mock Clerk and Supabase, so you can run them without service credentials.

```sh
pnpm test run          # Run the full Vitest suite once
pnpm lint              # Run ESLint
pnpm format:check      # Check formatting with Prettier
pnpm exec tsc --noEmit # Check TypeScript
```

Use `pnpm test` for watch mode during development.

The [date tests](__tests__/utils.test.ts) cover midnight UTC, New York standard and daylight time, month and year boundaries, and February 29 anniversaries. [Timer tests](__tests__/hooks/useTimeTracking.test.ts) simulate midnight and returning to a background tab. [Page access tests](__tests__/pageAccess.test.ts) exercise protected routes independently of the proxy.

## Local development

Authorized developers need a Clerk application and a Supabase project configured to accept Clerk session tokens. The app expects the onboarding flag in the session’s `metadata` claim and the `couples` and `moment_history` tables described in the [database types](database.types.ts). The repository does not include database migrations or access policies.

After installing dependencies, set these values in `.env.local` using development credentials.

```dotenv
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Run `pnpm dev` and open [localhost:3000](http://localhost:3000).

## Deployment

Vercel builds pull request previews and deploys the production site from `main`. GitHub shows the deployment status on each pull request. The project’s [build script](package.json) runs `next build`, which includes TypeScript checking.

## License

© 2025–2026 Ricky DeFazio. All rights reserved. You’re welcome to review the source on GitHub as part of my portfolio. See the [license](LICENSE) for terms on reuse.
