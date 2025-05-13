import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function BackToChallenges() {
  return (
    <Link
      href="/challenges"
      className="text-primary hover:text-primary-dark mb-6 inline-flex items-center transition-all duration-300 hover:-translate-x-1"
    >
      <ArrowLeft className="mr-2 h-4 w-4" />
      <span>Back to Challenges</span>
    </Link>
  );
}
