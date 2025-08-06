# Couples Corner

A relationship tracking app designed to help couples strengthen their bond through thoughtful challenges, milestone celebrations, and shared experiences. Track your love journey, celebrate achievements, and discover new ways to connect with your partner.

## ✨ Features

### 🏠 Dashboard
- **Relationship Overview**: Track your journey together with personalized insights
- **Quick Stats**: See your relationship milestones and progress at a glance
- **Customizable Experience**: Personalized dashboard with relationship-specific content

### 🎯 Moments & Challenges
- **Featured Moments**: Monthly curated experiences designed for couples
- **Moment Collections**: Browse and discover new activities and challenges
- **Progress Tracking**: Record and celebrate completed moments together
- **Rating System**: Rate your experiences and build your shared memory bank

### 💳 Premium Collections
- **Stripe Integration**: Secure payment processing for premium moment collections
- **Subscription Management**: Access to exclusive content and features
- **Collection Badges**: Earn badges for completed moment collections

### 👥 User Management
- **Secure Authentication**: Powered by Clerk for robust user management
- **Couple Profiles**: Create and manage your relationship profile
- **Onboarding Experience**: Guided setup for new couples

## 🚀 Getting Started

### Prerequisites

- Node.js 18.18.0 or newer
- pnpm 10 or newer
- Supabase account for database
- Clerk account for authentication
- Stripe account for payments (optional for development)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/couples-corner.git
   cd couples-corner
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory with the following variables:

   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_********
   CLERK_SECRET_KEY=sk_test_********

   # Supabase Database
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-anon-key
   SUPABASE_SECRET_KEY=your-secret-key
   SUPABASE_PROJECT_ID=your-project-id

   # Stripe Payments (Optional for development)
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_********
   STRIPE_SECRET_KEY=sk_test_********
   STRIPE_WEBHOOK_SECRET=whsec_********
   ```

4. Generate Supabase types (optional):

   ```bash
   pnpm run supabase:generate-types
   ```

5. Run the development server:

   ```bash
   pnpm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser to see the app!

## 🛠️ Technologies Used

### Core Framework
- [Next.js 15](https://nextjs.org/) - React framework with App Router and Turbopack
- [React 19](https://react.dev/) - UI library with latest features
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript

### Styling & UI
- [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://radix-ui.com/) - Accessible component primitives
- [Motion](https://motion.dev/) - React animation library
- [lucide-react](https://github.com/lucide-icons/lucide/tree/main/packages/lucide-react) - Icon library
- [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) - Celebration effects

### Backend & Services
- [Supabase](https://supabase.com/) - Database, storage, and backend services
- [Clerk](https://clerk.com/) - Authentication and user management
- [Stripe](https://stripe.com/) - Payment processing for premium subscriptions

### Development & Validation
- [Zod](https://zod.dev/) - Schema validation for forms and API endpoints
- [date-fns](https://date-fns.org/) - Date manipulation library
- [Vitest](https://vitest.dev/) - Testing framework
- [ESLint](https://eslint.org/) & [Prettier](https://prettier.io/) - Code linting and formatting

## 📁 Project Structure

```
couples-corner/
├── app/                    # Next.js App Router
│   ├── (authenticated)/   # Protected routes
│   │   ├── dashboard/     # Main dashboard
│   │   ├── browse/        # Moment collections
│   │   └── featured/      # Featured moments
│   ├── (public)/          # Public routes
│   ├── api/              # API routes
│   └── onboarding/       # User onboarding
├── components/           # Reusable UI components
├── contexts/            # React contexts
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
├── utils/               # Helper utilities
└── __tests__/           # Test files
```

## 🔧 Development Commands

```bash
# Development
pnpm dev              # Start development server with Turbopack
pnpm build            # Build for production
pnpm start            # Start production server

# Code Quality
pnpm lint             # Run ESLint
pnpm lint:fix         # Fix ESLint issues
pnpm format:prettier  # Format code with Prettier
pnpm format:check     # Check Prettier formatting

# Testing
pnpm test             # Run tests with Vitest

# Database
pnpm supabase:generate-types  # Generate TypeScript types from Supabase

# Stripe (Development)
pnpm stripe:test-webhook      # Test Stripe webhooks locally
```

## 🚀 Deployment

The application is designed to be deployed on [Vercel](https://vercel.com/) with the following considerations:

1. **Environment Variables**: Ensure all required environment variables are configured in your deployment platform
2. **Database**: Supabase handles the database and provides global edge functions
3. **Payments**: Stripe webhooks need to be configured for your production domain
4. **Authentication**: Clerk handles authentication with automatic scaling

## 🗺️ Development Roadmap

### Before Launch
- [ ] Terms and Conditions page
- [ ] Privacy Policy page
- [ ] User feedback system
- [ ] Enhanced moment navigation
- [ ] Prevent duplicate purchases

### Planned Features
- [ ] Newsletter integration
- [ ] Monthly automated moment updates
- [ ] Analytics integration (PostHog/Google Analytics)
- [ ] Dark mode theme
- [ ] User streak tracking
- [ ] Custom dashboard themes
- [ ] Badge collection system

### Future Enhancements
- [ ] Mobile app
- [ ] Advanced relationship insights
- [ ] Social sharing features
- [ ] Community features

## 📄 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. For questions or suggestions, please reach out to the project maintainers.
