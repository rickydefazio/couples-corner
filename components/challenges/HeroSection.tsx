import DynamicIcon from '@/components/DynamicIcon';
import { ChallengeType } from '@/data/challenges';
import { motion } from 'motion/react';
import Image from 'next/image';

export default function HeroSection({
  title,
  tags,
  image,
}: {
  title: string;
  tags: ChallengeType['tags'];
  image: string;
}) {
  return (
    <motion.div
      className="group relative mb-8 h-72 w-full overflow-hidden rounded-xl shadow-lg hover:shadow-xl md:h-96"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        priority
        sizes="(max-width: 768px) 100vw, 768px"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

      <motion.div
        className="absolute right-0 bottom-0 left-0 flex flex-col p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <motion.h1
          className="font-primary text-shadow mb-2 text-3xl tracking-wide text-white md:text-5xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {title}
        </motion.h1>

        <motion.div
          className="mb-2 flex flex-wrap gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {tags.map((tag, index) => (
            <motion.div
              key={index}
              className="flex cursor-default items-center rounded-full bg-white/30 px-3 py-1 text-sm text-white shadow-sm backdrop-blur-md hover:scale-105 hover:bg-white/40"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1, duration: 0.3 }}
            >
              <DynamicIcon name={tag.iconName} />
              <span className="ml-2">{tag.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
