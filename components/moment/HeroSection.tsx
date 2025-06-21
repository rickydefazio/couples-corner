import DynamicIcon from '@/components/DynamicIcon';
import { type MomentType } from '@/lib/data/types';
import { motion } from 'motion/react';
import Image from 'next/image';

// Function to get tag border colors based on the label (subtle accent for hero)
const getTagBorderColors = (label: string) => {
  // Budget tags
  if (['Free', 'Low', 'Medium', 'High'].includes(label)) {
    return 'border-green-300/60';
  }
  // Duration tags
  if (
    ['1-2 Hours', '2-3 Hours', '3-4 Hours', 'Half Day', 'Full Day'].includes(
      label
    )
  ) {
    return 'border-blue-300/60';
  }
  // Location tags
  if (['Indoor', 'Outdoor'].includes(label)) {
    return 'border-purple-300/60';
  }
  // Time tags
  if (['Daytime', 'Nighttime', 'Any Time'].includes(label)) {
    return 'border-orange-300/60';
  }
  // Special glowing border for type tags
  return 'border-purple-400/80 shadow-lg shadow-purple-500/30';
};

export default function HeroSection({
  title,
  tags,
  image,
}: {
  title: string;
  tags: MomentType['tags'];
  image: string;
}) {
  return (
    <motion.div
      className="group relative mb-8 h-64 w-full overflow-hidden rounded-2xl shadow-lg hover:shadow-xl sm:h-80 md:h-96"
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

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      <motion.div
        className="absolute right-0 bottom-0 left-0 p-4 sm:p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <motion.h1
          className="font-primary mb-3 text-3xl font-light tracking-wide text-white drop-shadow-lg sm:mb-4 sm:text-4xl md:mb-6 md:text-5xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {title}
        </motion.h1>

        <motion.div
          className="flex flex-wrap gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {tags.map((tag, index) => (
            <motion.div
              key={index}
              className={`flex items-center rounded-full border ${getTagBorderColors(tag.label)} bg-white/20 px-3 py-1.5 text-xs text-white backdrop-blur-sm sm:text-sm`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1, duration: 0.3 }}
            >
              <DynamicIcon
                name={tag.iconName}
                className="h-3 w-3 sm:h-4 sm:w-4"
              />
              <span className="ml-1.5 font-medium">{tag.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
