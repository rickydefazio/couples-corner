import React from 'react';

interface Tag {
  icon: React.ReactNode;
  label: string;
}

interface TagListProps {
  tags: Tag[];
}

export default function TagList({ tags }: TagListProps) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {tags.map((tag, index) => (
        <div
          key={index}
          className="flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-xs text-gray-600"
        >
          {tag.icon}
          <span>{tag.label}</span>
        </div>
      ))}
    </div>
  );
}
