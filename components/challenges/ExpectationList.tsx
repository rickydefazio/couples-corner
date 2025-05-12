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
          <li key={index} className="flex items-center gap-2">
            <span className="bg-primary inline-block h-1 w-1 rounded-full"></span>
            {expectation}
          </li>
        ))}
      </ul>
    </>
  );
}
