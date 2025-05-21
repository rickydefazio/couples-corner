import TagList from '@/components/quests/TagList';
import { Button } from '@/components/ui/button';
import { QuestType } from '@/data/quests';

import Image from 'next/image';
import Link from 'next/link';

type QuestCardProps = {
  quest: QuestType;
};

export default function QuestCard({ quest }: QuestCardProps) {
  return (
    <section className="animate-float relative py-12 text-center sm:py-16 lg:py-20">
      <div className="border-brand-rose-100 mx-auto max-w-md transform rounded-xl border bg-white p-6 shadow-xl transition-all hover:shadow-2xl sm:p-8 lg:p-10">
        <Image
          src="/picnic.png"
          alt="Mysterious Quest"
          className="mb-6 h-64 w-full rounded-lg object-cover shadow-md"
          width={400}
          height={300}
        />
        <h2 className="font-primary text-primary mb-3 text-2xl sm:text-3xl">
          {quest.title}
        </h2>
        <p className="mb-6 px-2 text-sm leading-relaxed text-slate-500">
          {quest.description}
        </p>

        <TagList tags={quest.tags} />

        <Link href={`/quests/${quest.id}`}>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary-dark w-full transform cursor-pointer rounded-lg px-8 py-3 font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg active:scale-95"
          >
            Activate Quest
          </Button>
        </Link>
      </div>
    </section>
  );
}
