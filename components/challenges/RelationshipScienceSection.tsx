export default function RelationshipScienceSection({
  scienceFact,
  scienceSource,
}: {
  scienceFact: string;
  scienceSource: string;
}) {
  return (
    <div className="border-secondary bg-secondary-lightest/10 rounded-lg border-l-4 p-6 shadow-md transition-all duration-300 hover:shadow-lg">
      <h3 className="text-secondary-dark mb-2 font-bold tracking-wide">
        Relationship Science
      </h3>
      <p className="leading-relaxed text-slate-600">{scienceFact}</p>
      <p className="mt-2 text-xs text-slate-500">Source: {scienceSource}</p>
    </div>
  );
}
