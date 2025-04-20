# Couples Corner

A beautiful, interactive relationship app that celebrates your love journey with your significant other. Track time together, unlock milestone achievements, and strengthen your bond with thoughtful relationship challenges.

![Couples Corner Preview](https://via.placeholder.com/800x400?text=Couples+Corner+Preview)

## ✨ Features

### Currently Available

- **Interactive Love Timer**: Track years, months, days, hours, minutes, and seconds since your relationship began
- **Milestone Achievements**: Unlock special badges as your relationship reaches important yearly milestones (1-50 years)
- **Beautiful Animations**: Enjoy floating hearts, animated text effects, and a visually appealing interface
- **Celebration Effects**: Experience confetti animations when unlocking new achievements
- **Responsive Design**: Works beautifully on both desktop and mobile devices
- **Monthly Challenges**: Access relationship-strengthening activities designed for couples

### Coming Soon

- **User Authentication**: Secure login and profile management through Clerk integration
- **Data Persistence**: Store your relationship milestones, completed challenges, and progress with Supabase
- **Premium Subscription**: Unlock enhanced features with Stripe payment processing

## 💎 Pricing Plans

### Basic (Free)

- Digital Relationship Footprint
- Time in Love Tracker
- Milestone Achievements with Highlight Journal
- 1 Monthly Couple Challenge
- Ad-Supported Experience

### Premium

- Everything in Basic
- Milestone Achievements with Photo Highlights
- 3 Monthly Couple Challenges
- Daily Relationship Insights
- Ad-Free Experience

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
     const startDate = '2022-07-30T00:00:00'; // Your First Date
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
- [Anime.js](https://animejs.com/) - JavaScript animation library
- [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) - Celebration effects
- [Embla Carousel](https://www.embla-carousel.com/) - Carousel/slider component

### Coming Integrations

- [Clerk](https://clerk.com/) - Authentication and user management
- [Supabase](https://supabase.com/) - Database and backend services
- [Stripe](https://stripe.com/) - Payment processing
