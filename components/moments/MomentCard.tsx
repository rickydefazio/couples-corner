'use client';

import TagList from '@/components/moments/TagList';
import { Button } from '@/components/ui/button';
import { MomentType } from '@/data/moments';
import { useConfettiFireworks } from '@/hooks/useConfettiFireworks';
import { motion } from 'motion/react';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';

type MomentCardProps = {
  moment: MomentType;
};

export default function MomentCard({ moment }: MomentCardProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isTriggered, setIsTriggered] = useState(false);
  useConfettiFireworks(buttonRef, isTriggered);

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="animate-float relative z-10 text-center">
        <div className="mx-auto w-fit lg:mx-0 lg:ml-auto">
          <h2 className="font-writing mb-10 text-center text-4xl font-bold text-slate-700">
            Monthly Moment
          </h2>

          <div className="mx-auto max-w-md transform rounded-xl border border-rose-100 bg-white p-6 shadow-md transition-all hover:shadow-lg sm:p-8 sm:shadow-xl sm:hover:shadow-2xl lg:mx-0 lg:ml-auto lg:p-10">
            <Image
              src="/picnic.png"
              alt="Monthly Moment"
              className="mb-6 h-64 w-full rounded-lg object-cover shadow-md"
              width={400}
              height={300}
            />
            <h2 className="font-primary text-primary mb-3 text-2xl sm:text-3xl">
              {moment.title}
            </h2>
            <p className="mb-6 px-2 text-sm leading-relaxed text-slate-500">
              {moment.description}
            </p>

            <TagList tags={moment.tags} />

            {/* TODO: The featured moment should be fetched from DB */}
            <Link href="/moments/1">
              <Button
                ref={buttonRef}
                onClick={() => setIsTriggered(true)}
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
