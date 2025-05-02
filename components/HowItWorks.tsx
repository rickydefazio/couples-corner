import Link from 'next/link';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16">
      <div className="container mx-auto max-w-5xl px-4">
        <h2 className="font-primary text-primary mb-6 text-center text-3xl md:text-4xl">
          How It Works
        </h2>

        <p className="mx-auto mb-12 max-w-3xl text-center text-gray-600">
          Getting started with Couples Corner is easy. Follow these simple steps
          to begin your love journey.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-2xl font-bold text-red-500">
              1
            </div>
            <h3 className="mb-4 text-xl font-bold">Create Your Account</h3>
            <p className="text-gray-600">
              Sign up for free and create your couple profile with basic
              information about your relationship.
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-2xl font-bold text-red-500">
              2
            </div>
            <h3 className="mb-4 text-xl font-bold">Add Your Milestones</h3>
            <p className="text-gray-600">
              Document your special moments, from your first date to your
              biggest achievements together.
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-2xl font-bold text-red-500">
              3
            </div>
            <h3 className="mb-4 text-xl font-bold">Start Challenges</h3>
            <p className="text-gray-600">
              Explore our relationship challenges designed to bring you closer
              and create new memories together.
            </p>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/signup"
            className="bg-primary hover:bg-primary-dark rounded-full px-8 py-3 font-bold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >
            Get Started Now
          </Link>
        </div>
      </div>
    </section>
  );
}
