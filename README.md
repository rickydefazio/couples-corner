# Couples Corner

A beautiful, interactive relationship timer that tracks the time you've spent together with your significant other. Celebrate your love journey with animated visuals, milestone achievements, and a customizable experience.

![Couples Corner Preview](https://via.placeholder.com/800x400?text=Couples+Corner+Preview)

## ✨ Features

- **Interactive Love Timer**: Track years, months, days, hours, minutes, and seconds since your relationship began
- **Milestone Achievements**: Unlock special badges as your relationship reaches important year milestones
- **Beautiful Animations**: Enjoy floating hearts and animated text effects
- **Celebration Effects**: Experience confetti animations when revealing achievements
- **Responsive Design**: Works beautifully on both desktop and mobile devices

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
   Edit `src/app/page.tsx` and modify the `startDate` parameter with your own date:
   ```tsx
   export default function Home() {
     return <LoveTimerApp startDate='YYYY-MM-DDT00:00:00' />;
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
