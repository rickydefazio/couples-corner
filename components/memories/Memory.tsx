import { DynamicIcon } from '@/components/DynamicIcon';
import { mapCategoryToIconName } from '@/lib/utils';
import { MapPin, X } from 'lucide-react';

type Memory = {
  id: string;
  date: string;
  title: string;
  description: string;
  image: string;
  isChallenge: boolean;
  isFavorite: boolean;
  location: string;
  category: string;
};

export default function Memory({ memory }: { memory: Memory }) {
  return (
    <div
      key={memory.id}
      className="border-primary/30 bg-primary-light/30 overflow-hidden rounded-xl border shadow-sm hover:shadow-md"
    >
      {/* Header with heart icon, title and date */}
      <div className="bg-primary-lighter rounded-t-xl p-3">
        <div className="flex items-start">
          <div className="bg-secondary mr-3 flex h-10 w-10 items-center justify-center rounded-full p-1.5 shadow-sm">
            <DynamicIcon
              name={mapCategoryToIconName(memory.category)}
              size={20}
            />
          </div>
          <div>
            <h3 className="font-writing text-xl font-bold text-slate-800">
              {memory.title}
            </h3>
            <p className="text-xs text-slate-700">{memory.date}</p>
          </div>
          <div className="ml-auto">
            <button
              className="cursor-pointer rounded-full p-1.5 text-black transition-colors hover:bg-white/50"
              aria-label="Remove memory"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative h-40 bg-white/80 p-4">
        <p className="text-sm leading-relaxed text-slate-600">
          {memory.description}
        </p>

        {/* Location - as requested */}
        <div className="absolute bottom-4 flex items-center text-xs text-slate-500">
          <MapPin className="mr-1 h-3 w-3" />
          {memory.location}
        </div>
      </div>
    </div>
  );
}
