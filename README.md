# Couples Corner

## License

© 2025–2026 Ricky DeFazio. [All rights reserved](LICENSE).

Prospective employers are welcome to review the source on GitHub. Please
avoid forking or cloning this repository and ask for written permission
before reusing my code.

## 🚀 Getting Started (authorized developers only)

### Prerequisites

- Node.js 20.0.0 or newer (LTS recommended)
- pnpm 10 or newer

### Installation

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Set up environment variables:
   Create a `.env.local` file in the root directory with the following variables:

   ```
   # Clerk
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_********
   CLERK_SECRET_KEY=sk_test_********

   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-anon-key
   SUPABASE_SECRET_KEY=your-secret-key

   # Kit


   # Stripe
   ```

3. Run the development server:

   ```bash
   pnpm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the app!

## 🛠️ Technologies Used

- [Next.js 15](https://nextjs.org/) - React framework with App Router
- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Motion](https://motion.dev/) - React animation library
- [Clerk](https://clerk.com/) - Authentication and user management
- [Supabase](https://supabase.com/) - Database, storage, and backend services
- [lucide-react](https://github.com/lucide-icons/lucide/tree/main/packages/lucide-react) - Icon library
- [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) - Celebration effects
- [Vitest](https://vitest.dev/) - Testing framework
- [date-fns](https://date-fns.org/) - Date manipulation library

### Coming Integrations

- [Zod](https://zod.dev/) - Schema validation for forms and API endpoints
- [Stripe](https://stripe.com/) - Payment processing for premium subscriptions


## 📝 Development Roadmap
