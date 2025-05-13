import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import IconSelector from '@/components/IconSelector';
import { challenges } from '@/data/challenges';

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
    spicy,
    isPremium,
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
        className="text-primary hover:text-primary-dark mb-6 inline-flex items-center transition-colors"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        <span>Back to Challenges</span>
      </Link>

      {/* Hero section */}
      <div className="relative mb-8 h-72 w-full overflow-hidden rounded-xl md:h-96">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 768px"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        <div className="absolute right-0 bottom-0 left-0 flex flex-col p-6">
          <h1 className="font-primary mb-2 text-3xl text-white text-shadow-sm md:text-5xl">
            {title}
          </h1>

          <div className="mb-2 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <div
                key={index}
                className="flex items-center rounded-full bg-white/20 px-3 py-1 text-sm text-white backdrop-blur-sm"
              >
                <IconSelector iconName={tag.iconName} />
                <span className="ml-2">{tag.label}</span>
              </div>
            ))}
          </div>

          {isPremium && (
            <div className="mt-2">
              <span className="bg-primary rounded-full px-3 py-1 text-sm font-bold text-white">
                Premium
              </span>
              {spicy && (
                <span className="text-primary ml-2 rounded-full bg-black px-3 py-1 text-sm font-bold">
                  Spicy
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main content */}
      <div className="space-y-8 rounded-xl bg-white p-6 shadow-md md:p-8">
        {/* Description */}
        <div>
          <p className="text-lg text-slate-700 italic">{description}</p>
        </div>

        {/* Key practical information section */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Duration */}
          <div className="flex items-center">
            <IconSelector iconName="Clock" className="text-primary" />
            <p className="ml-2 font-bold text-slate-600">
              Estimated Duration: {duration}
            </p>
          </div>

          {/* Difficulty */}
          <div className="flex items-center">
            <IconSelector iconName="BarChart" className="text-primary" />
            <p className="ml-2 font-bold text-slate-600">
              Difficulty: {difficulty}
            </p>
          </div>
        </div>

        {/* Relationship Science Fact - Positioned early to provide context */}
        <div className="rounded-lg border-l-4 border-blue-500 bg-blue-50 p-4">
          <h3 className="mb-2 font-bold text-blue-700">Relationship Science</h3>
          <p className="text-slate-600">{scienceFact}</p>
          <p className="mt-2 text-xs text-slate-500">Source: {scienceSource}</p>
        </div>

        {/* Backstory - Positioned earlier as context for the activity */}
        <div>
          <h2 className="font-primary text-primary mb-3 text-2xl">
            About This Challenge
          </h2>
          <p className="text-slate-600">{backstory}</p>
        </div>

        {/* Relationship Benefits Section */}
        <div>
          <h2 className="font-primary text-primary mb-3 text-2xl">
            Relationship Benefits
          </h2>
          <div className="flex flex-wrap gap-3">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center rounded-full bg-slate-100 px-4 py-2"
              >
                <IconSelector iconName={benefit.iconName} />
                <span className="ml-2 text-slate-700">{benefit.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Supplies - Converted to an interactive checklist */}
        <div>
          <h2 className="font-primary text-primary mb-3 text-2xl">
            What You'll Need
          </h2>
          <div className="space-y-3">
            {supplies.map((supply, index) => (
              <div
                key={index}
                className="flex items-center rounded-full bg-slate-50 p-3"
              >
                <input
                  type="checkbox"
                  id={`supply-${index}`}
                  className="text-primary focus:ring-primary h-5 w-5 rounded border-slate-300"
                />
                <label
                  htmlFor={`supply-${index}`}
                  className="ml-3 flex flex-1 cursor-pointer items-center"
                >
                  <IconSelector
                    iconName={supply.iconName}
                    className="text-primary mr-2"
                  />
                  <span className="text-slate-700">{supply.name}</span>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Instructions - Core value of the page */}

        <div>
          <h2 className="font-primary text-primary mb-3 text-2xl">
            Instructions
          </h2>
          <ol className="space-y-4">
            {instructions.map((instruction, index) => (
              <li key={index} className="flex items-center">
                <span className="bg-primary mr-3 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-white">
                  {index + 1}
                </span>

                <p className="text-slate-600">{instruction}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Discussion Prompts - Enhances the experience */}
        <div>
          <h2 className="font-primary text-primary mb-3 text-2xl">
            Discussion Prompts
          </h2>
          <ul className="space-y-3">
            {discussionPrompts.map((prompt, index) => (
              <li key={index} className="rounded-lg bg-slate-50 p-4">
                <p className="text-slate-700 italic">"{prompt}"</p>
              </li>
            ))}
          </ul>
        </div>

        <hr />

        {/* Challenge Completion */}
        <div className="flex flex-col items-center justify-center gap-4 pt-2">
          <div className="flex flex-col gap-2">
            <h2 className="text-primary font-primary text-left text-2xl">
              Challenge Completion
            </h2>
            <p className="text-slate-600">
              Complete this challenge together and share your experience with
              us. Your feedback helps us create better challenges!
            </p>
          </div>

          <button className="inline-flex w-fit cursor-pointer items-center rounded-full bg-green-500 px-6 py-3 font-bold text-white transition hover:bg-green-600">
            <CheckCircle className="mr-2 h-5 w-5" />
            Challenge Completed
          </button>
        </div>
      </div>
    </div>
  );
}
