import Icon from '@/components/Icon';

export default function KeyInformationSection({
  description,
  duration,
  difficulty,
}: {
  description: string;
  duration: string;
  difficulty: string;
}) {
  return (
    <>
      <p className="text-lg leading-relaxed text-slate-700 italic">
        {description}
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-center rounded-lg border border-slate-100 bg-slate-50 p-4 transition-all duration-300 hover:bg-slate-100">
          <Icon name="Clock" className="text-primary" />
          <p className="ml-2 font-bold text-slate-700">
            Estimated Duration: {duration}
          </p>
        </div>
        <div className="flex items-center rounded-lg border border-slate-100 bg-slate-50 p-4 transition-all duration-300 hover:bg-slate-100">
          <Icon name="BarChart" className="text-primary" />
          <p className="ml-2 font-bold text-slate-700">
            Difficulty: {difficulty}
          </p>
        </div>
      </div>
    </>
  );
}
