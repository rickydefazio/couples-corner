'use client';

import TagList from '@/components/moment/TagList';
import { Button } from '@/components/ui/button';
import { type MomentType } from '@/lib/data/types';
import { generateTags } from '@/utils/generateTags';
import { motion } from 'motion/react';

import Image from 'next/image';
import Link from 'next/link';

type MomentCardProps = {
  moment: MomentType;
};

export default function MomentCard({ moment }: MomentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="animate-float relative z-10 text-center">
        <div className="mx-auto w-fit lg:mx-0 lg:ml-auto">
          <h2 className="font-glory mb-10 text-center text-4xl font-bold text-slate-700 drop-shadow-md text-shadow-md">
            Monthly Moment
          </h2>

          <div className="mx-auto max-w-md transform rounded-xl border border-rose-100 bg-white p-6 shadow-md transition-all hover:shadow-lg sm:p-8 sm:shadow-lg sm:hover:shadow-xl lg:mx-0 lg:ml-auto lg:p-10">
            <Image
              src={moment.image}
              alt="Monthly Moment"
              className="mb-6 h-64 w-full rounded-lg object-cover shadow-md"
              width={400}
              height={300}
              priority
            />
            <h2 className="font-primary text-primary mb-3 text-2xl sm:text-3xl">
              {moment.title}
            </h2>
            <p className="mb-6 px-2 text-sm leading-relaxed text-slate-500">
              {moment.description}
            </p>

            <TagList tags={generateTags(moment)} />

            <Link href="/featured">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary-dark w-full transform cursor-pointer rounded-lg px-8 py-3 font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg active:scale-95"
              >
                {'View Details'}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
