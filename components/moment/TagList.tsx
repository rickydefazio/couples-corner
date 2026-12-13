'use client';

import { DynamicIcon } from '@/components/DynamicIcon';
import { cn } from '@/lib/utils';
import { getTagColors } from '@/utils';
import { motion, Variants } from 'motion/react';

interface Tag {
  iconName: string;
  label: string;
}

interface TagListProps {
  tags: Tag[];
  className?: string;
}

export default function TagList({ tags, className }: TagListProps) {
  const tagVariants: Variants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  return (
    <div className={cn('mb-8 flex flex-wrap justify-center gap-3', className)}>
      {tags.map((tag, index) => (
        <motion.div
          variants={tagVariants}
          key={index}
          className={`flex cursor-default items-center gap-1 rounded-full px-2 py-1 text-xs ${getTagColors(tag.label)}`}
          whileHover="hover"
          initial="initial"
        >
          <DynamicIcon name={tag.iconName} />
          <span>{tag.label}</span>
        </motion.div>
      ))}
    </div>
  );
}
