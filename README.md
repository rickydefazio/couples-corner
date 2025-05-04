# Couples Corner

A beautiful, interactive relationship app that celebrates your love journey with your significant other. Track time together, unlock milestone achievements, and strengthen your bond with thoughtful relationship challenges.

![Couples Corner Preview](https://via.placeholder.com/800x400?text=Couples+Corner+Preview)

## ✨ Features

### Currently Available

- **Interactive Love Timer**: Track years, months, days, hours, minutes, and seconds since your relationship began
- **Interactive Timeline**: Create and view important moments in your relationship journey
- **Beautiful Animations**: Enjoy floating hearts, animated text effects, and a visually appealing interface
- **Celebration Effects**: Experience confetti animations for various events
- **Responsive Design**: Works beautifully on both desktop and mobile devices
- **Authentication**: Secure login and profile management through Clerk integration
- **Protected Routes**: Key features like timeline and challenges are protected for authenticated users only

### In Progress

- **Data Persistence**: Store your relationship milestones, completed challenges, and progress with Supabase
- **Premium Subscription**: Unlock enhanced features with Stripe payment processing
- **Image Storage**: Save and retrieve photos for milestones with Supabase Storage
- **Form Validation**: Robust validation with Zod for all user inputs
- **Serverless Functions**: Supabase Edge Functions for secure backend operations

## 💎 Pricing Plans

### First Spark (Free)

- Complete Digital Relationship Footprint
- Interactive Relationship Timeline
- Yearly Milestone Celebrations with Journal
- Starter Pack of Engaging Couple Challenges
- One-Click Social Media Sharing
- Personalized Relationship Insights

### Eternal Flame (Premium)

- All First Spark Features Included
- Enhanced Milestones with Photo Memories
- New Couple Challenges Available Monthly
- Collectible Achievement Badges
- 100% Ad-Free Experience
- Priority Access to All New Features

## 🚀 Getting Started

### Prerequisites

- Node.js 18.18.0 or newer
- pnpm 10 or newer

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

   ```
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_********
   CLERK_SECRET_KEY=sk_test_********

   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

4. Run the development server:

   ```bash
   pnpm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see the app!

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
- [Embla Carousel](https://www.embla-carousel.com/) - Carousel/slider component
- [Vitest](https://vitest.dev/) - Testing framework

### Coming Integrations

- [Zod](https://zod.dev/) - Schema validation for forms and API endpoints
- [Stripe](https://stripe.com/) - Payment processing for premium subscriptions
- [date-fns](https://date-fns.org/) - Date manipulation library

## 📝 Development Roadmap

- [x] Project setup with Next.js, React, TypeScript, and Tailwind CSS
- [x] Authentication with Clerk
- [x] Protected routes and middleware
- [x] Interactive relationship timeline
- [x] Responsive UI with mobile-first approach
- [ ] Database setup with Supabase
- [ ] Image storage with Supabase Storage
- [ ] Premium subscription with Stripe
- [ ] Form validation with Zod
- [ ] Serverless functions with Supabase Edge Functions
- [ ] Offline capabilities with service workers
- [ ] Push notifications for relationship milestones
