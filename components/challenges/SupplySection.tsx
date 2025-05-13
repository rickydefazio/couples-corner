export default function SupplySection({ supplies }: { supplies: string[] }) {
  return (
    <div className="rounded-lg bg-slate-50 p-6">
      <h2 className="font-primary text-primary mb-4 text-2xl tracking-wide">
        What You'll Need
      </h2>
      <div className="flex flex-col space-y-3 sm:grid sm:grid-cols-2 sm:gap-3 sm:space-y-0">
        {supplies.map((supply, index) => (
          <div
            key={index}
            className="flex items-center rounded-full border border-slate-100 bg-white p-3 shadow-sm transition-all duration-300 hover:shadow-md active:scale-95"
          >
            <div className="relative h-5 w-5">
              <input
                type="checkbox"
                id={`supply-${index}`}
                className="peer checked:border-primary checked:bg-primary focus:ring-primary absolute h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 transition-colors duration-200 focus:ring-offset-0"
              />
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-white opacity-0 peer-checked:opacity-100">
                ✓
              </span>
            </div>
            <label
              htmlFor={`supply-${index}`}
              className="ml-3 flex flex-1 cursor-pointer items-center"
            >
              <span className="text-slate-700">{supply}</span>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
