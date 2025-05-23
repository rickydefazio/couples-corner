'use client';

import TagList from '@/components/moments/TagList';
import { Button } from '@/components/ui/button';
import { MomentType } from '@/data/moments';
import { useConfettiEffect } from '@/hooks/useConfettiEffect';
import { motion } from 'motion/react';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';

type MomentCardProps = {
  moment: MomentType;
};

export default function MomentCard({ moment }: MomentCardProps) {
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isTriggered, setIsTriggered] = useState(false);
  useConfettiEffect(buttonRef, isTriggered);

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="animate-float relative z-10 py-12 text-center">
        <div className="border-brand-rose-100 mx-auto max-w-md transform rounded-xl border bg-white p-6 shadow-xl transition-all hover:shadow-2xl sm:p-8 lg:p-10">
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

          <Link href={`/moments/${moment.id}`}>
            <Button
              ref={buttonRef}
              onClick={() => setIsTriggered(true)}
              size="lg"
              className="bg-primary hover:bg-primary-dark w-full transform cursor-pointer rounded-lg px-8 py-3 font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg active:scale-95"
            >
              {pathname === '/' ? 'Unlock This Experience' : 'View Details'}
            </Button>
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
