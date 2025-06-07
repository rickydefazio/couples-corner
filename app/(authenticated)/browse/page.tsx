import PageContainer from '@/components/layout/PageContainer';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Browse | Couples Corner',
  description: 'Browse moment collections',
};

// TODO: Refine this
export default async function BrowsePage() {
  return (
    <PageContainer className="py-12">
      <div className="min-h-screen p-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 space-y-4">
            <h1 className="text-primary font-primary text-4xl font-bold tracking-wider sm:text-5xl">
              Browse Collections
            </h1>
            <p className="text-lg text-slate-600">
              Choose a collection to view the moments within
            </p>
          </div>

          {/* 3-column grid for collections */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Core Collection */}
            <Link href="/browse/core">
              <div className="group hover:border-primary/20 cursor-pointer rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-md">
                <div className="flex flex-col items-center space-y-4 text-center">
                  <div className="bg-primary/10 rounded-full p-4">
                    <div className="bg-primary h-8 w-8 rounded-full"></div>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">Core</h3>
                  <p className="text-sm text-slate-600">
                    Essential moments and memories
                  </p>
                </div>
              </div>
            </Link>

            {/* Coming Soon Collection */}
            <div className="group cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <div className="flex flex-col items-center space-y-4 text-center">
                <div className="rounded-full bg-slate-200 p-4">
                  <div className="h-8 w-8 rounded-full bg-slate-400"></div>
                </div>
                <h3 className="text-xl font-semibold text-slate-500">
                  Coming Soon
                </h3>
                <p className="text-sm text-slate-400">
                  New collections are on the way
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
