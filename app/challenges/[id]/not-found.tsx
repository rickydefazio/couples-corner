import Link from 'next/link';

export default function ChallengeNotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <h2 className="font-primary text-primary mb-4 text-3xl">
        Challenge Not Found
      </h2>
      <p className="mb-6 text-slate-600">
        Oops! The challenge you&apos;re looking for doesn&apos;t exist or has
        been removed.
      </p>
      <Link
        href="/challenges"
        className="bg-primary hover:bg-primary-dark rounded-full px-6 py-2 font-bold text-white transition-colors"
      >
        Back to Challenges
      </Link>
    </div>
  );
}
