import Icon from '@/components/Icon';
import { challenges } from '@/data/challenges';
import { ArrowLeft, CheckCircle, Heart } from 'lucide-react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const challenge = challenges.find((c) => c.id === parseInt(id));

  if (!challenge) {
    return {
      title: 'Challenge Not Found | Couples Corner',
    };
  }

  return {
    title: `${challenge.title} | Couples Corner`,
    description: challenge.description,
  };
}

export default async function ChallengePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const challenge = challenges.find((c) => c.id === parseInt(id));

  if (!challenge) notFound();

  const {
    title,
    description,
    tags,
    image,
    backstory,
    duration,
    supplies,
    instructions,
    difficulty,
    benefits,
    discussionPrompts,
    scienceFact,
    scienceSource,
  } = challenge;

  return (
    <div className="mx-auto max-w-4xl">
      {/* Back button */}
      <Link
        href="/challenges"
        className="text-primary hover:text-primary-dark mb-6 inline-flex items-center transition-all duration-300 hover:-translate-x-1"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        <span>Back to Challenges</span>
      </Link>

      {/* Hero section */}
      <div className="group relative mb-8 h-72 w-full overflow-hidden rounded-xl shadow-lg transition-all duration-500 hover:shadow-xl md:h-96">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          priority
          sizes="(max-width: 768px) 100vw, 768px"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        <div className="absolute right-0 bottom-0 left-0 flex flex-col p-6">
          <h1 className="font-primary text-shadow mb-2 text-3xl tracking-wide text-white md:text-5xl">
            {title}
          </h1>

          <div className="mb-2 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <div
                key={index}
                className="flex cursor-default items-center rounded-full bg-white/30 px-3 py-1 text-sm text-white shadow-sm backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/40"
              >
                <Icon name={tag.iconName} />
                <span className="ml-2">{tag.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="space-y-8 rounded-xl border border-slate-100 bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl md:p-8">
        {/* Description */}
        <div>
          <p className="text-lg leading-relaxed text-slate-700 italic">
            {description}
          </p>
        </div>

        {/* Key practical information section */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Duration */}
          <div className="flex items-center rounded-lg border border-slate-100 bg-slate-50 p-4 transition-all duration-300 hover:bg-slate-100">
            <Icon name="Clock" className="text-primary" />
            <p className="ml-2 font-bold text-slate-700">
              Estimated Duration: {duration}
            </p>
          </div>

          {/* Difficulty */}
          <div className="flex items-center rounded-lg border border-slate-100 bg-slate-50 p-4 transition-all duration-300 hover:bg-slate-100">
            <Icon name="BarChart" className="text-primary" />
            <p className="ml-2 font-bold text-slate-700">
              Difficulty: {difficulty}
            </p>
          </div>
        </div>

        {/* Relationship Science Fact */}
        <div className="border-secondary bg-secondary-lightest/10 rounded-lg border-l-4 p-6 shadow-md transition-all duration-300 hover:shadow-lg">
          <h3 className="text-secondary-dark mb-2 font-bold tracking-wide">
            Relationship Science
          </h3>
          <p className="leading-relaxed text-slate-600">{scienceFact}</p>
          <p className="mt-2 text-xs text-slate-500">Source: {scienceSource}</p>
        </div>

        {/* Backstory */}
        <div className="rounded-lg bg-slate-50 p-6">
          <h2 className="font-primary text-primary mb-3 text-2xl tracking-wide">
            About This Challenge
          </h2>
          <p className="leading-relaxed text-slate-600">{backstory}</p>
        </div>

        {/* Relationship Benefits Section */}
        <div className="rounded-lg bg-slate-50 p-6">
          <h2 className="font-primary text-primary mb-4 text-2xl tracking-wide">
            Relationship Benefits
          </h2>
          <div className="flex flex-wrap gap-3">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-primary-lightest/70 group flex cursor-default items-center rounded-full border border-slate-100 px-4 py-2 shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center transition-transform duration-300 group-hover:scale-105">
                  <Heart className="mr-2 h-4 w-4" />
                  <span className="text-slate-700">{benefit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Supplies */}
        <div className="rounded-lg bg-slate-50 p-6">
          <h2 className="font-primary text-primary mb-4 text-2xl tracking-wide">
            What You'll Need
          </h2>
          <div className="flex flex-col space-y-3 sm:grid sm:grid-cols-2 sm:gap-3 sm:space-y-0">
            {supplies.map((supply, index) => (
              <div
                key={index}
                className="flex items-center rounded-full border border-slate-100 bg-white p-3 shadow-sm transition-all duration-300 hover:shadow-md active:scale-95"
              >
                <div className="relative h-5 w-5">
                  <input
                    type="checkbox"
                    id={`supply-${index}`}
                    className="peer checked:border-primary checked:bg-primary focus:ring-primary absolute h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 transition-colors duration-200 focus:ring-offset-0"
                  />
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-white opacity-0 peer-checked:opacity-100">
                    ✓
                  </span>
                </div>
                <label
                  htmlFor={`supply-${index}`}
                  className="ml-3 flex flex-1 cursor-pointer items-center"
                >
                  <span className="text-slate-700">{supply}</span>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Instructions - Enhanced numbered list */}
        <div className="rounded-lg bg-slate-50 p-6">
          <h2 className="font-primary text-primary mb-4 text-2xl tracking-wide">
            Instructions
          </h2>
          <ol className="space-y-4">
            {instructions.map((instruction, index) => (
              <li key={index} className="flex items-start gap-x-3">
                <span className="bg-secondary flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white shadow-md text-shadow-sm">
                  {index + 1}
                </span>
                <p className="text-slate-600">{instruction}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Discussion Prompts - Enhanced card styling */}
        <div className="rounded-lg bg-slate-50 p-6">
          <h2 className="font-primary text-primary mb-4 text-2xl tracking-wide">
            Discussion Prompts
          </h2>
          <ul className="space-y-3">
            {discussionPrompts.map((prompt, index) => (
              <li
                key={index}
                className="border-tertiary rounded-lg border-l-4 bg-white p-5 shadow-md transition-all duration-300 hover:shadow-lg"
              >
                <p className="leading-relaxed text-slate-700 italic">
                  "{prompt}"
                </p>
              </li>
            ))}
          </ul>
        </div>

        <hr className="border-t border-slate-200" />

        {/* Challenge Completion - Enhanced button */}
        <div className="flex flex-col items-center justify-center gap-4 pt-2">
          <div className="flex flex-col gap-2">
            <h2 className="text-primary font-primary text-left text-2xl tracking-wide">
              Challenge Completion
            </h2>
            <p className="leading-relaxed text-slate-600">
              Complete this challenge together and share your experience with
              us. Your feedback helps us create better challenges!
            </p>
          </div>

          <button className="my-2 flex w-fit cursor-pointer items-center rounded-full bg-gradient-to-r from-green-500 to-green-600 px-6 py-3 font-bold text-white shadow-md transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg active:translate-y-[1px]">
            <CheckCircle className="mr-2 h-5 w-5 animate-bounce" />
            Challenge Completed
          </button>
        </div>
      </div>
    </div>
  );
}
