import type { Memory } from '@/lib/supabase/memories';
import { ChevronDown, Heart, Images } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const previewSize = 4;

export default function YourMemories({
  memories,
}: {
  memories: Memory[] | null;
}) {
  const remaining = memories?.slice(previewSize) ?? [];

  return (
    <section
      aria-labelledby="memories-title"
      className="space-y-5 pt-2 text-center"
    >
      <h2
        id="memories-title"
        className="flex items-center justify-center gap-3 text-2xl font-bold text-slate-800"
      >
        <Images aria-hidden="true" className="text-primary size-6" />
        Your Memories
      </h2>
      {!memories || memories.length === 0 ? (
        <p className="text-sm text-balance text-slate-600 sm:text-base">
          {memories
            ? 'Capture a moment together to add its illustration here.'
            : 'We couldn’t load your memories. Please try again later.'}
        </p>
      ) : (
        <MemoryList memories={memories.slice(0, previewSize)} />
      )}
      {remaining.length > 0 && (
        <details className="group">
          <summary className="text-primary-dark hover:bg-primary-lightest inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full px-4 text-sm font-bold [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">
              Show {remaining.length} more{' '}
              {remaining.length === 1 ? 'memory' : 'memories'}
            </span>
            <span className="hidden group-open:inline">
              Show fewer memories
            </span>
            <ChevronDown
              aria-hidden="true"
              className="size-4 group-open:rotate-180"
            />
          </summary>
          <div className="mt-5">
            <MemoryList memories={remaining} />
          </div>
        </details>
      )}
    </section>
  );
}

function MemoryList({ memories }: { memories: Memory[] }) {
  return (
    <ul className="-mx-1.5 flex flex-wrap justify-center gap-y-3 sm:-mx-2.5 sm:gap-y-5">
      {memories.map(({ href, image, title, count }) => (
        <li key={href} className="w-1/2 max-w-70 px-1.5 sm:px-2.5 md:w-1/4">
          <Link
            href={href}
            className="flex h-full flex-col items-center rounded-xl border border-slate-200 bg-white p-2 pb-4 shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 motion-safe:transition motion-safe:hover:-translate-y-1 sm:p-3 sm:pb-5"
          >
            <Image
              src={image}
              alt=""
              width={240}
              height={240}
              sizes="(max-width: 767px) 48vw, (max-width: 1152px) 23vw, 240px"
              className="aspect-square h-auto w-full rounded-lg object-cover"
            />
            <span className="mt-3 mb-1 text-sm font-bold text-balance text-slate-800 sm:text-base">
              {title}
              <span className="sr-only">.</span>
            </span>
            <span className="mt-auto flex items-center gap-1.5 text-xs text-slate-600 sm:text-sm">
              <Heart
                aria-hidden="true"
                className="text-primary size-3.5 fill-current"
              />
              {count === 1
                ? 'Captured once'
                : `Captured ${count.toLocaleString('en-US')} times`}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
