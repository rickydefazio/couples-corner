import RelationshipSummary from '@/components/dashboard/RelationshipSummary';
import YourMemories from '@/components/dashboard/YourMemories';
import PageContainer from '@/components/layout/PageContainer';
import TagList from '@/components/moment/TagList';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { MomentType } from '@/lib/data/types';
import type { Memory } from '@/lib/supabase/memories';
import { generateTags } from '@/utils/generateTags';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Dashboard({
  featuredMoment,
  memories,
}: {
  featuredMoment: MomentType | null;
  memories: Memory[] | null;
}) {
  return (
    <PageContainer className="relative max-w-6xl space-y-6 py-8 sm:space-y-8 sm:py-12">
      <RelationshipSummary />

      {featuredMoment ? (
        <Card className="grid gap-0 overflow-hidden border-slate-200 p-0 lg:grid-cols-[44%_1fr]">
          <div className="relative aspect-3/2 lg:aspect-auto">
            <Image
              src={featuredMoment.image}
              alt=""
              fill
              loading="eager"
              sizes="(max-width: 1023px) 100vw, (max-width: 1152px) 44vw, 465px"
              className="object-cover"
            />
          </div>
          <section className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
            <p className="text-primary-dark flex items-center gap-2 text-xs font-bold tracking-widest uppercase">
              <Sparkles aria-hidden="true" className="size-4" />
              Monthly Moment
            </p>
            <h2 className="mt-3 text-2xl font-bold text-balance text-slate-800 lg:text-3xl">
              {featuredMoment.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 lg:text-base">
              {featuredMoment.description}
            </p>
            <TagList
              tags={generateTags(featuredMoment)}
              className="mt-5 mb-0 justify-start gap-2"
            />
            <div className="mt-7 flex flex-col items-center gap-2 sm:flex-row sm:gap-6">
              <Button
                asChild
                size="lg"
                className="bg-primary-dark h-12 w-full rounded-full text-base font-bold text-white hover:bg-red-700 sm:w-auto sm:has-[>svg]:px-6"
              >
                <Link href="/featured">
                  View moment <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <BrowseLink />
            </div>
          </section>
        </Card>
      ) : (
        <div className="text-center">
          <BrowseLink />
        </div>
      )}

      <YourMemories memories={memories} />

      <figure className="mx-auto max-w-2xl px-3 text-center">
        <Heart
          aria-hidden="true"
          className="text-primary mx-auto mb-3 size-5 fill-current"
        />
        <blockquote className="font-glory text-lg leading-relaxed text-balance text-slate-600 sm:text-2xl">
          A lifetime in love is a collection of ordinary days made extraordinary
          by the person we choose to share them with.
        </blockquote>
      </figure>
    </PageContainer>
  );
}

function BrowseLink() {
  return (
    <Link
      href="/browse/core"
      className="hover:text-primary-dark inline-flex min-h-11 items-center rounded-md text-sm font-bold text-slate-700 underline-offset-4 hover:underline"
    >
      Browse all moments
    </Link>
  );
}
