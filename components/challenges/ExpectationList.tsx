import { ArrowRight } from 'lucide-react';

interface ExpectationsListProps {
  expectations: string[];
}

export default function ExpectationsList({
  expectations,
}: ExpectationsListProps) {
  return (
    <>
      <h4 className="mb-2 font-bold text-slate-700">What to expect:</h4>
      <ul className="space-y-2 text-sm text-slate-600">
        {expectations.map((expectation, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="text-primary">
              <ArrowRight size={16} className="h-5" />
            </span>
            {expectation}
          </li>
        ))}
      </ul>
    </>
  );
}
