export default function InstructionsSection({
  instructions,
}: {
  instructions: string[];
}) {
  return (
    <div className="rounded-lg bg-slate-50 p-6">
      <h2 className="font-primary text-primary mb-4 text-2xl tracking-wide">
        Instructions
      </h2>
      <ol className="space-y-4">
        {instructions.map((instruction, index) => (
          <li key={index} className="flex items-start gap-x-3">
            <span className="bg-secondary flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white shadow-md text-shadow-sm">
              {index + 1}
            </span>
            <p className="text-slate-600">{instruction}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
