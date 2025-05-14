import { ChallengeType } from '@/data/challenges';
import { Flame } from 'lucide-react';

interface SpicyOptionSectionProps {
  spicyOption?: ChallengeType['spicyOption'];
}

export default function SpicyOptionSection({
  spicyOption,
}: SpicyOptionSectionProps) {
  if (!spicyOption) return null;

  return (
    <div className="rounded-lg bg-gradient-to-br from-purple-900 to-indigo-900 p-6 text-white shadow-lg">
      <div className="mb-4 flex items-center">
        <Flame className="mr-2 h-5 w-5 text-pink-400" />
        <h3 className="text-xl font-bold text-pink-300">Spicy Additions</h3>
      </div>

      <p className="mb-5 text-purple-100">{spicyOption.description}</p>

      <div className="mb-5">
        <h4 className="mb-2 font-semibold text-pink-200">Spicy Suggestions:</h4>
        <ul className="space-y-2">
          {spicyOption.additions.map((addition, index) => (
            <li key={index} className="flex items-start">
              <span className="mr-2 text-pink-400">•</span>
              <span>{addition}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-md bg-purple-950/50 p-3 text-sm text-purple-200 italic">
        <p>{spicyOption.note}</p>
      </div>
    </div>
  );
}
