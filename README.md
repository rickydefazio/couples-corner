# Couples Corner

A beautiful, interactive relationship app that celebrates your love journey with your significant other. Track time together, unlock milestone achievements, and strengthen your bond with thoughtful relationship challenges.

![Couples Corner Preview](https://via.placeholder.com/800x400?text=Couples+Corner+Preview)

## ✨ Features

### Currently Available

- **Interactive Love Timer**: Track years, months, days, hours, minutes, and seconds since your relationship began
- **Milestones**: Unlock special badges as your relationship reaches important yearly milestones (1-50 years)
- **Beautiful Animations**: Enjoy floating hearts, animated text effects, and a visually appealing interface
- **Celebration Effects**: Experience confetti animations for various events
- **Responsive Design**: Works beautifully on both desktop and mobile devices
- **Monthly Challenges**: Access relationship-strengthening activities designed for couples

### Coming Soon

- **User Authentication**: Secure login and profile management through Clerk integration
- **Data Persistence**: Store your relationship milestones, completed challenges, and progress with Supabase
- **Premium Subscription**: Unlock enhanced features with Stripe payment processing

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

3. Configure your relationship start date:
   Edit `src/app/timeline/page.tsx` and modify the `startDate` parameter with your own date:

   ```tsx
   export default function Timeline() {
     const startDate = '2022-07-30'; // Your Anniversary Date
     // ...
   }
   ```

4. Run the development server:

   ```bash
   pnpm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see your love timer!

## 🛠️ Technologies Used

- [Next.js 15](https://nextjs.org/) - React framework
- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Motion](https://motion.dev/) - React animation library
- [lucide-react](https://github.com/lucide-icons/lucide/tree/main/packages/lucide-react) - Icon library
- [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) - Celebration effects
- [Embla Carousel](https://www.embla-carousel.com/) - Carousel/slider component
- [Vitest](https://vitest.dev/) - Testing framework

### Coming Integrations

- [Supabase](https://supabase.com/) - Authentication, user management, database, and backend services
- [Stripe](https://stripe.com/) - Payment processing
